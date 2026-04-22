export const folders = {
  parentIdAgendamento: "822580",
};
declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    WCMAPI: any;
  }
}

export const WCMAPI = {
  serverURL: ["http://localhost", "http://192.168.5.168"].some((link) => window.location.origin.includes(link)) ? "https://fluig.jotanunes.com" : window.location.origin,
  userEmail: ["http://localhost", "http://192.168.5.168"].some((link) => window.location.origin.includes(link)) ? "william@datawer.com" : window.WCMAPI.userEmail,
  getUserLogin: () => {
    return ["http://localhost", "http://192.168.5.168"].some((link) => window.location.origin.includes(link)) ? "wffluig" : window.WCMAPI.getUserLogin();
  },
  dataSet: "/api/public/ecm/dataset/datasets/",
  apiInvoke: "/api/public/2.0/authorize/client/invoke/",
  consultaSqlRM: "/api/framework/v1/consultaSQLServer/RealizaConsulta/",
  movimento: "/api/mov/v1/Movements/",
  dataServerRM: "/RMSRestDataServer/rest/",
  sendMail: "/api/public/2.0/mail",

  searchDocumentsFolder: (folderId: string) => `/content-management/api/v2/folders/${folderId}/documents`,
  uploadAndCreteDocument: (fileName: string, folderId: string) => `/content-management/api/v2/documents/upload/${fileName}/${folderId}/publish`,
};
