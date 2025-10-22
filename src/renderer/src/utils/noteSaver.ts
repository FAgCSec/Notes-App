import { ipcRenderer } from "electron";

export async function guardarNota(nombre: string, contenido: string) {
  const resultado = await ipcRenderer.invoke("guardar-nota", {
    nombre,
    contenido,
  });

  if (resultado.success) {
    console.log("✅ Nota guardada en:", resultado.path);
  } else {
    console.error("❌ Error al guardar nota:", resultado.error);
  }

  return resultado;
}
