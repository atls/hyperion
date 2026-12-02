import java.io.File
import java.io.ByteArrayOutputStream
import javax.inject.Inject
import org.gradle.api.DefaultTask
import org.gradle.api.tasks.TaskAction
import org.gradle.process.ExecOperations

abstract class VersionBumpTask @Inject constructor(
    private val execOperations: ExecOperations,
) : DefaultTask() {

    @TaskAction
    fun run() {
        val modulePath = project.findProperty("module")
            ?.toString()
            ?: error("pass -Pmodule=path/to/module")

        val bumpType = project.findProperty("bump")
            ?.toString()
            ?: "minor"

        val file = project.file("$modulePath/build.gradle.kts")
        require(file.exists()) { "build.gradle.kts not found in $modulePath" }

        val source = project.findProperty("kmpReleaseSource")?.toString()
        if (source != null && reuseRelease(source, file)) return

        val text = file.readText()
        val regex = Regex("""version\s*=\s*"(\d+)\.(\d+)\.(\d+)"""")
        val match = regex.find(text)
            ?: error("version not found in $modulePath")

        val (major, minor, patch) = match.destructured

        val next = when (bumpType) {
            "major" -> "${major.toInt() + 1}.0.0"
            "minor" -> "$major.${minor.toInt() + 1}.0"
            "patch" -> "$major.$minor.${patch.toInt() + 1}"
            else -> error("unknown bump type: $bumpType")
        }

        file.writeText(text.replace(regex, """version = "$next""""))

        writeOutput("version=$next\n")

        println("VERSION=$next")
    }

    private fun reuseRelease(source: String, versionFile: File): Boolean {
        require(source.matches(Regex("[0-9a-f]{40}"))) { "Expected a full KMP release source SHA" }
        git("merge-base", "--is-ancestor", source, "HEAD")

        val commits = git(
            "log", "--fixed-strings", "--grep=KMP-Release-Source: $source",
            "--format=%H%x09%(trailers:key=KMP-Release-Source,valueonly=true,separator=%x2c)%x09%(trailers:key=KMP-Release-Version,valueonly=true,separator=%x2c)",
            "--", project.relativePath(versionFile),
        )
        val release = commits.lineSequence()
            .map { it.split('\t') }
            .firstOrNull { it.size == 3 && it[1] == source }
            ?: return false

        val (revision, _, version) = release
        check(version.matches(Regex("\\d+\\.\\d+\\.\\d+"))) {
            "KMP release commit $revision has no valid version trailer"
        }
        writeOutput("revision=$revision\nversion=$version\n")
        logger.lifecycle("Reusing KMP release $version from $revision")
        return true
    }

    private fun writeOutput(contents: String) {
        project.findProperty("versionOutputFile")?.toString()?.let { outputPath ->
            project.file(outputPath).appendText(contents)
        }
    }

    private fun git(vararg args: String): String {
        val output = ByteArrayOutputStream()
        execOperations.exec {
            workingDir(project.projectDir)
            commandLine("git", *args)
            standardOutput = output
        }
        return output.toString(Charsets.UTF_8.name()).trimEnd('\n', '\r')
    }
}
