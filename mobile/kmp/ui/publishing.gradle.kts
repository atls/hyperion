import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPublication
import org.gradle.api.publish.maven.tasks.GenerateMavenPom
import org.gradle.api.publish.maven.tasks.PublishToMavenRepository
import org.xml.sax.InputSource
import java.net.URI
import javax.xml.xpath.XPathFactory

configure<PublishingExtension> {
    publications.withType<MavenPublication>().configureEach {
        groupId = project.group.toString()
        version = project.version.toString()

        pom {
            name.set(project.name)
            description.set(project.description ?: "")
            url.set("https://github.com/atls/hyperion")

            licenses {
                license {
                    name.set("The Apache License, Version 2.0")
                    url.set("https://www.apache.org/licenses/LICENSE-2.0.txt")
                }
            }

            developers {
                developer {
                    id.set("atls")
                    name.set("Atlantis Team")
                    email.set("me@atls.team")
                }
            }

            scm {
                connection.set("scm:git:git://github.com/atls/hyperion.git")
                developerConnection.set("scm:git:ssh://github.com:atls/hyperion.git")
                url.set("https://github.com/atls/hyperion/tree/master/mobile/kmp")
            }
        }
    }

    repositories {
        maven {
            name = "GitHubPackages"
            url = URI.create("https://maven.pkg.github.com/atls/hyperion")
            credentials {
                username = System.getenv("GITHUB_ACTOR") ?: project.findProperty("gpr.user") as String?
                password = System.getenv("GITHUB_TOKEN") ?: project.findProperty("gpr.key") as String?
            }
        }
    }
}

val kmpReleaseVersion = providers.gradleProperty("kmpReleaseVersion")
val kmpReleaseRevision = providers.gradleProperty("kmpReleaseRevision")
val checkoutRevision = providers.exec {
    commandLine("git", "rev-parse", "HEAD")
}.standardOutput.asText
val generatePoms = tasks.withType<GenerateMavenPom>()
val verifyKmpReleaseVersion = tasks.register("verifyKmpReleaseVersion") {
    dependsOn(generatePoms)
    val poms = files(providers.provider { generatePoms.map { it.destination } })
    inputs.files(poms)
    inputs.property("expectedVersion", kmpReleaseVersion)
    inputs.property("expectedRevision", kmpReleaseRevision).optional(true)

    doLast {
        kmpReleaseRevision.orNull?.let { expected ->
            val actual = checkoutRevision.get().trim()
            check(actual == expected) { "KMP checkout is $actual, expected release commit $expected" }
        }
        val expected = kmpReleaseVersion.get()
        val xpath = XPathFactory.newInstance().newXPath()
        val versionPath = "/*[local-name()='project']/*[local-name()='version']"
        check(!poms.isEmpty) { "No Maven POMs generated for verification" }
        poms.forEach { pom ->
            val actual = xpath.evaluate(versionPath, InputSource(pom.toURI().toString()))
            check(actual == expected) { "KMP POM version is $actual, expected $expected: $pom" }
        }
        logger.lifecycle("Verified KMP POM version $expected for ${poms.files.size} publications")
    }
}

if (kmpReleaseVersion.isPresent) {
    tasks.withType<PublishToMavenRepository>().configureEach {
        dependsOn(verifyKmpReleaseVersion)
    }
}
