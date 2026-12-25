export interface ChangedFile {
  // With slashes, from the root of the project: 契約/2026/見積書.docx.
  readonly path: string;
  readonly change?: "added" | "edited" | "deleted";
  readonly added?: number;
  readonly removed?: number;
}

export interface FileNode {
  readonly kind: "file";
  readonly name: string;
  readonly file: ChangedFile;
}

export interface FolderNode {
  readonly kind: "folder";
  readonly name: string;
  readonly path: string;
  readonly children: readonly TreeNode[];
}

export type TreeNode = FileNode | FolderNode;

interface OpenFolder {
  readonly folders: Map<string, OpenFolder>;
  readonly files: FileNode[];
}

const emptyFolder = (): OpenFolder => ({ folders: new Map(), files: [] });

function nodesOf(folder: OpenFolder, path: string): readonly TreeNode[] {
  const folders = [...folder.folders].map(([name, inner]): FolderNode => {
    const own = path === "" ? name : `${path}/${name}`;
    const children = nodesOf(inner, own);
    const [only] = children;
    // A folder that holds nothing but another one shares its line.
    return children.length === 1 && only?.kind === "folder"
      ? { ...only, name: `${name}/${only.name}` }
      : { kind: "folder", name, path: own, children };
  });
  return [...folders, ...folder.files];
}

// Folders before files, each in the order the files were given.
export function fileTreeOf(files: readonly ChangedFile[]): readonly TreeNode[] {
  const root = emptyFolder();
  for (const file of files) {
    const parts = file.path.split("/").filter((part) => part !== "");
    const name = parts.pop() ?? file.path;
    let folder = root;
    for (const part of parts) {
      const next = folder.folders.get(part) ?? emptyFolder();
      folder.folders.set(part, next);
      folder = next;
    }
    folder.files.push({ kind: "file", name, file });
  }
  return nodesOf(root, "");
}

export const linesOf = (
  files: readonly ChangedFile[],
): { readonly added: number; readonly removed: number } => ({
  added: files.reduce((sum, file) => sum + (file.added ?? 0), 0),
  removed: files.reduce((sum, file) => sum + (file.removed ?? 0), 0),
});
