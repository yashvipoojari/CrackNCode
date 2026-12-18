
const fs = require("fs");
const path = require("path");
const os = require("os");

const MAX_FILES = 30;
const MAX_FILE_BYTES = 256 * 1024;
const MAX_TOTAL_BYTES = 1024 * 1024;

function safeRelativePath(input) {
  if (typeof input !== "string" || !input.trim()) {
    throw new Error("Every workspace file needs a relative path.");
  }

  const normalized = input.replace(/\\/g, "/");

  if (
    normalized.startsWith("/") ||
    /^[a-zA-Z]:/.test(normalized) ||
    normalized.split("/").some(
      (part) => part === ".." || part === ""
    )
  ) {
    throw new Error(`Unsafe workspace path: ${input}`);
  }

  return normalized;
}

function normalizeFiles(files, mainFileName) {
  if (files == null) files = [];

  if (!Array.isArray(files)) {
    throw new Error("files must be an array.");
  }

  if (files.length > MAX_FILES) {
    throw new Error(
      `A maximum of ${MAX_FILES} files is allowed.`
    );
  }

  const result = new Map();
  let totalBytes = 0;

  for (const file of files) {
    if (
      !file ||
      typeof file.path !== "string" ||
      typeof file.content !== "string"
    ) {
      throw new Error(
        "Each file must contain string path and content fields."
      );
    }

    const relativePath = safeRelativePath(file.path);
    const bytes = Buffer.byteLength(file.content, "utf8");

    if (bytes > MAX_FILE_BYTES) {
      throw new Error(
        `${relativePath} exceeds the 256 KB per-file limit.`
      );
    }

    totalBytes += bytes;

    if (totalBytes > MAX_TOTAL_BYTES) {
      throw new Error(
        "Workspace files exceed the 1 MB total limit."
      );
    }

    result.set(relativePath, file.content);
  }

  // Only require the main file when the caller supplied workspace files.
  if (
    result.size > 0 &&
    typeof mainFileName === "string" &&
    mainFileName.trim()
  ) {
    const mainPath = safeRelativePath(mainFileName);

    if (!result.has(mainPath)) {
      throw new Error(
        `Main file "${mainPath}" was not included in files.`
      );
    }
  }

  return result;
}

function createWorkspace(
  prefix,
  files,
  defaultMainPath,
  defaultCode,
  mainFileName
) {
  const directory = fs.mkdtempSync(
    path.join(os.tmpdir(), prefix)
  );

  const normalized = normalizeFiles(files, mainFileName);

  if (normalized.size === 0) {
    normalized.set(defaultMainPath, defaultCode);
  }

  for (const [relativePath, content] of normalized.entries()) {
    const destination = path.resolve(
      directory,
      relativePath
    );

    const root = path.resolve(directory) + path.sep;

    if (!destination.startsWith(root)) {
      fs.rmSync(directory, {
        recursive: true,
        force: true
      });

      throw new Error(
        `Unsafe workspace path: ${relativePath}`
      );
    }

    fs.mkdirSync(path.dirname(destination), {
      recursive: true
    });

    fs.writeFileSync(destination, content, "utf8");
  }

  return {
    directory,
    files: [...normalized.keys()],
    mainFile: mainFileName || defaultMainPath
  };
}

function cleanupWorkspace(directory) {
  try {
    fs.rmSync(directory, {
      recursive: true,
      force: true
    });
  } catch (error) {
    console.error(
      "Workspace cleanup failed:",
      error.message
    );
  }
}

module.exports = {
  createWorkspace,
  cleanupWorkspace,
  normalizeFiles
};
