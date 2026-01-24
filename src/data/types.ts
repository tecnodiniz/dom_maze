export type Opt = {
  answer: string;
  key: number;
  layer_key: number;
};

export type Question = {
  q: string;
  opts: Opt[];
};
