import { ConsoleReporter } from '@serenity-js/console-reporter';
import { ArtifactArchiver, configure } from '@serenity-js/core';

/**
 * Wires Serenity/JS reporting: JSON artifacts are archived to
 * `target/site/serenity`, which `serenity-bdd run` (see package.json's
 * `report` script) turns into the browsable HTML report at
 * `target/site/serenity/index.html`.
 */
configure({
	crew: [ArtifactArchiver.storingArtifactsAt('target/site/serenity'), ConsoleReporter.forDarkTerminals()],
});
