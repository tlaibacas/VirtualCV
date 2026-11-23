const content = "Content-Type";
const json = "application/json; charset=utf-8";
const msg = "message";
const stat = "status";
const err = "error";

const stringIt = (data: string) => JSON.stringify(data);

export { content, json, stringIt, msg, stat, err };
