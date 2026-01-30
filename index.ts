import { exit } from "process";
import { existsSync, mkdirSync, readdirSync, renameSync, type PathLike } from "fs";
import { parseFile } from "music-metadata";
import path from "path";

const INPUT_FOLDER = "./music/";
const OUTPUT_FOLDER = "./output/";
const UNCATEGORIZED_FOLDER = "./uncategorized/";
const SUPPORTED_FILE_EXTENSIONS = [
	"m4a",
];
const SHOW_YEAR = false;

main();

function main() {
	let files: string[] = [];
	try {
		files = readdirSync(INPUT_FOLDER);
	} catch (exception) {
		console.log(`Unable to find ${INPUT_FOLDER} folder.`);
		exit(1);
	}

	mkdirIfNotExists(UNCATEGORIZED_FOLDER);
	mkdirIfNotExists(OUTPUT_FOLDER);

	let idx = 1;
	files.forEach(async (file_name) => {
		const file_extension = file_name.split(".").at(-1) || "";
		if (!SUPPORTED_FILE_EXTENSIONS.includes(file_extension)) {
			console.log(`File with unsupported extension ${file_name}`);
			return;
		}

		const file_full_path = path.join(INPUT_FOLDER, file_name)
		const file = await parseFile(file_full_path);

		if (!file.common.artists || !file.common.album || !file.common.title) {
			renameSync(file_full_path, path.join(UNCATEGORIZED_FOLDER, file_name));
			return;
		}

		const artist = (file.common.artists[0] || "").split(", ")[0];
		const album = file.common.album;
		const title = file.common.title;
		const artist_folder = path.join(OUTPUT_FOLDER, artist || "");
		let album_folder = path.join(artist_folder, `${album || ""}`);
		if (SHOW_YEAR) {
			album_folder += ` (${file.common.year})`;
		}

		mkdirIfNotExists(artist_folder);
		mkdirIfNotExists(album_folder);

		renameSync(file_full_path, path.join(album_folder, `${title}.${file_extension}`));

		let message = `[${idx}/${files.length}]`.padEnd(15) + 
			`${artist} `.padEnd(50, " ") +
			`${title}`;
		console.log(message);
		idx++;
	})
}

function mkdirIfNotExists(folder: PathLike) {
	if (!existsSync(folder)) {
		mkdirSync(folder);
	}
}
