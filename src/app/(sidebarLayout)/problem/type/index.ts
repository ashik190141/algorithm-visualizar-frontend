export interface Example {
  input: string;
  output: string;
}

export interface Problem {
  id: string;
  title: string;
  description: string;
  inputFormat: string;
  outputFormat: string;
  constraint: string;
  exampleInput: Example[]
}


export interface Result {
  input: string;
  expectedOutput: string;
  actualOutput: string;
  error: string;
  passed: boolean;
}

export interface ResponseData {
  success: boolean;
  message: string;
  data: {
    success: boolean;
    message: string;
    data: Result[]
  };
}