import getDataSet from "./fluigDataset";

export async function runSqlFluig(sql: string) {
  return await getDataSet({
    name: "ds_dw_Sql",
    fields: [sql, "java:/jdbc/AppDS"],
    constraints: null,
    order: null,
  });
}


export async function runSqlFluigGenerico(sql: string) {
  return await getDataSet({
    name: "ds_dw_sql_generico",
    fields: [sql, "java:/jdbc/AppDS"],
    constraints: null,
    order: null,
  });
}
