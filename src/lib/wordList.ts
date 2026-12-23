import { open, save } from "@tauri-apps/plugin-dialog";
import { readTextFile, writeTextFile } from "@tauri-apps/plugin-fs";

const MAX_WORD_LENGTH = 50;

export const normalizeCustomWord = (word: string) =>
  word
    .replace(/[<>"']/g, "")
    .replace(/\s+/g, " ")
    .trim();

/** The words in `text` (one per line) that aren't in `existing`, in order. */
export const parseWordList = (text: string, existing: string[]): string[] => {
  const seen = new Set(existing);
  const added: string[] = [];
  for (const line of text.replace(/^\uFEFF/, "").split(/\r\n|\r|\n/)) {
    const word = normalizeCustomWord(line);
    if (!word || word.length > MAX_WORD_LENGTH || seen.has(word)) continue;
    seen.add(word);
    added.push(word);
  }
  return added;
};

/** Lets the user pick a file and saves the words, one per line. */
export const exportWordList = async (
  words: string[],
  { fileName, fileType }: { fileName: string; fileType: string },
): Promise<void> => {
  const path = await save({
    defaultPath: `${fileName}.txt`,
    filters: [{ name: fileType, extensions: ["txt"] }],
  });
  if (path) await writeTextFile(path, `${words.join("\n")}\n`);
};

/** The new words in a file the user picks, or `null` if they cancel. */
export const importWordList = async (
  existing: string[],
  fileType: string,
): Promise<string[] | null> => {
  const path = await open({
    multiple: false,
    filters: [{ name: fileType, extensions: ["txt"] }],
  });
  return path ? parseWordList(await readTextFile(path), existing) : null;
};
