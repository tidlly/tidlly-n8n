const path = require('path');
const { task, src, dest } = require('gulp');
const {copyFile} = require('fs/promises');

task('build:icons', copyIcons);

async function copyIcons() {
	await copyFile('nodes/Tidlly/tidlly.svg', 'dist/nodes/Tidlly/tidlly.svg');
	return copyFile('pnpm-lock.yaml', 'dist/pnpm-lock.yaml');
}
