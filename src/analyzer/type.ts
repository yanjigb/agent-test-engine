export interface ProjectInventory {
  root: string;
  language: string[];
  frameworks: string[];
  sourceFiles: SourceFile[];
  testFiles: string[];
  dependencies: string[];
}

export interface SourceFile {
  path: string;
  language: string;
  functions: string[];
  classes: string[];
  imports: string[];
}