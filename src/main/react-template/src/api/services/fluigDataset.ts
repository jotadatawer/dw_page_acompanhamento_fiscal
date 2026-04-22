import { WCMAPI } from "../apiConfig";
import fluigApi from "../axios/fluigApi";

type constraints = {
  _field: string;
  _initialValue: string;
  _finalValue: string;
  _type: 0 | 1 | 2;
};

export type Dataset = {
  name: string;
  fields: string[] | null;
  constraints: constraints[];
  order: "asc" | "desc";
};

export default function getDataSet(body: Dataset) {
  return fluigApi.request({
    url: WCMAPI.dataSet,
    method: "POST",
    data: body,
  });
}
