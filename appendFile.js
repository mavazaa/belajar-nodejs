const fs = require("fs");
const logger = require("./logging");

const newMsg = "Transaksi berhasil";

fs.appendFile("riwayat.txt", newMsg, "utf-8", (error) => {
  if (error) {
    console.error(error.message);
    return;
  }
  console.log("Data berhasil ditambahkan");
});

logger.info("ini akan menyimpan log transaksi");
logger.warn("ini akan menyimpan log waring", { message: "error message" });

// ! cara menjalankannya = di terminal ketik "node appenFile.js (nama file nya)"
