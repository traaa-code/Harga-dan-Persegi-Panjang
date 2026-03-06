function total_belanja(Barang, jumlahBeli, ongkir) {
    const total = Barang.harga * jumlahBeli + ongkir;
    return `total harga: ${total}`
}

console.log(total_belanja({ harga: 20000 }, 3, 8000))


function total_barang(harga_jual, jumlah_stock, ongkir) {
    const total = harga_jual * jumlah_stock + ongkir;
    return total
}

let total_smua = total_barang(4000, 5, 15000)
console.log(total_smua)