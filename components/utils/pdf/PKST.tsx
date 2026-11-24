"use client";

import { Page, Text, View } from "@react-pdf/renderer";
import { stylePdf } from "./stylePdf";
import { DataDataPengajuan } from "../Interfaces";
import moment from "moment";
import { IDRFormat } from "@/components/v1/appUtils";
import { getAngsuran, getFullAge } from "@/components/Utils";
import { getUsiaTanggalLunas } from "../inputUtils";
const angkaTerbilang = require("angka-menjadi-terbilang");
moment.locale("id");

export default function PKST({ data }: { data: DataDataPengajuan }) {
  const angs = getAngsuran(
    data.DataPembiayaan.plafond,
    data.DataPembiayaan.tenor,
    data.DataPembiayaan.mg_bunga,
    data.DataPembiayaan.pembulatan,
    data.jenis_margin,
  ).angsuran;
  const angsSumdan = getAngsuran(
    data.DataPembiayaan.plafond,
    data.DataPembiayaan.tenor,
    data.DataPembiayaan.margin_bank,
    data.DataPembiayaan.pembulatan,
    data.jenis_margin,
  ).angsuran;
  const admin =
    data.DataPembiayaan.plafond * (data.DataPembiayaan.by_admin_bank / 100);
  const { year, month, day } = getFullAge(
    moment(data.DataPembiayaan.tanggal_lahir, "DD-MM-YYYY").format(
      "YYYY-MM-DD",
    ),
    moment().format("YYYY-MM-DD"),
  );
  const lunas = getUsiaTanggalLunas(
    moment().format("YYYY-MM-DD"),
    moment(data.DataPembiayaan.tanggal_lahir, "DD-MM-YYYY").format(
      "YYYY-MM-DD",
    ),
    data.DataPembiayaan.tenor,
  );
  const start = moment(data.tanggal_cetak_akad);
  const end = moment(data.tanggal_cetak_akad).add(
    data.DataPembiayaan.tenor,
    "month",
  );

  return (
    <Page
      size={"A4"}
      style={{
        ...stylePdf.root,
        fontSize: 8,
        paddingVertical: 40,
        paddingHorizontal: 60,
        lineHeight: 1.5,
        textAlign: "justify",
      }}
    >
      <View
        style={{ textAlign: "center", fontWeight: "bold", marginBottom: 20 }}
      >
        <Text style={{ fontSize: 12 }}>PERJANJIAN KREDIT</Text>
        <Text>NO : {data.nomor_akad}</Text>
      </View>

      <Text>
        Perjanjian Kredit ini dibuat dan di tandatangani pada hari{" "}
        {moment(data.tanggal_cetak_akad).format("DDDD")},tanggal{" "}
        {moment(data.tanggal_cetak_akad).format("DD")} Bulan{" "}
        {moment(data.tanggal_cetak_akad).format("MMMM")} Tahun{" "}
        {moment(data.tanggal_cetak_akad).format("YYYY")}, bertempat di Gedung{" "}
        <Text style={{ fontWeight: "bold" }}>
          KOPERASI JASA FADILLAH AQILA SEJAHTRA (KOPJAS FAS)
        </Text>{" "}
        yang berkedudukan di Kabupaten Bandung, selanjutnya disebut “Perjanjian”
        oleh dan antara :
      </Text>
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          gap: 2,
          marginTop: 5,
          marginBottom: 5,
        }}
      >
        <Text style={{ width: 8 }}>I.</Text>
        <Text>
          Nandang Hermawan dengan jabatan Kepala Pengelola, dalam hal ini
          bertindak selaku Kuasa Direksi berdasarkan Surat Kuasa No.
          588/BPRST-DIR/XI/2026, Tanggal 20 November 2026 dari dan oleh
          karenanya sah bertindak untuk dan atas nama PT BANK PEREKONOMIAN
          RAKYAT SINAR TERANG berkedudukan di Bekasi, yang beralamat di Jl.
          Bulevar Selatan Blok UA No. 05 (Ruko Emerald Commercial) Summarecon
          Bekasi, Kelurahan Marga Mulya, Kecamatan Bekasi Utara, Kota Bekasi
          17142, maka selanjutnya disebut selaku PIHAK PERTAMA.
        </Text>
      </View>
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          gap: 2,
          marginTop: 5,
          marginBottom: 5,
        }}
      >
        <Text style={{ width: 8 }}>II.</Text>
        <Text>
          {data.nama || data.DataPembiayaan.name}, tempat dan tanggal lahir :{" "}
          {data.DataPembiayaan.tempat_lahir},{" "}
          {data.DataPembiayaan.tanggal_lahir} dengan No KTP: {data.nik}
          beralamat di {data.DataPengajuanAlamat.alamat} RT{" "}
          {data.DataPengajuanAlamat.rt} RW {data.DataPengajuanAlamat.rw},
          KELURAHAN {data.DataPengajuanAlamat.kelurahan}, KECAMATAN{" "}
          {data.DataPengajuanAlamat.kecamatan}, {data.DataPengajuanAlamat.kota},{" "}
          {data.DataPengajuanAlamat.provinsi}{" "}
          {data.DataPengajuanAlamat.kode_pos}, Dalam melakukan hubungan hukum
          ini yang bersangkutan mendapat persetujuan dari pihak ahliwaris yang
          bernama : {data.DataPengajuanPasangan.nama_pasangan} (
          {data.DataPengajuanPasangan.tanggal_lahir_pasangan}) berdasarkan Kartu
          Keluarga No : _____________________________ tanggal
          ____________________, sehingga pihak ahliwaris selanjutnya di sebut
          selaku AVALIS, maka dengan ini selanjutnya disebut DEBITUR selaku
          PIHAKKEDUA.
        </Text>
      </View>
      <Text>Maka keduanya secara bersama-sama disebut PARA PIHAK.</Text>
      <Text>
        PARA PIHAK menerangkan terlebih dahulu : Bahwa PIHAK KEDUA merupakan
        Pensiunan PNS/ Pensiunan TNI/ Pensiunan POLRI, membutuhkan penambahan
        dana untuk keperluan Konsumtif dan PIHAK KEDUA telah mengajukan
        permohonan kredit kepada PIHAK PERTAMA dan PIHAK PERTAMA bersedia
        memberikan kredit kepada PIHAK KEDUA, karenanya PIHAK PIHAK sepakat dan
        setuju untuk membuat Perjanjian Kredit dengan ketentuan-ketentuan serta
        syarat-syarat sebagai berikut :{" "}
      </Text>

      <View style={{ marginTop: 10, marginBottom: 10 }}>
        <Text style={{ fontWeight: "bold", textAlign: "center" }}>PASAL 1</Text>
        <Text
          style={{ marginBottom: 5, fontWeight: "bold", textAlign: "center" }}
        >
          KETENTUAN POKOK FASILITAS KREDIT
        </Text>
        <Text>
          PIHAK PERTAMA setuju untuk memberikan fasilitas kredit kepada PIHAK
          KEDUA dengan ketentuan pokok:
        </Text>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>1.</Text>
          <Text style={{ width: 100 }}>Jenis Kredit</Text>
          <Text style={{ width: 4 }}>:</Text>
          <Text style={{ flex: 1 }}>Kredit Konsumtif</Text>
        </View>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>2.</Text>
          <Text style={{ width: 100 }}>Nilai Plafond</Text>
          <Text style={{ width: 4 }}>:</Text>
          <Text style={{ flex: 1 }}>
            Rp. {IDRFormat(data.DataPembiayaan.plafond)}
          </Text>
        </View>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>3.</Text>
          <Text style={{ width: 100 }}>Tujuan Penggunaan</Text>
          <Text style={{ width: 4 }}>:</Text>
          <Text style={{ flex: 1 }}>Untuk {data.tujuan_penggunaan1}</Text>
        </View>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>4.</Text>
          <Text style={{ width: 100 }}>Jangka Waktu</Text>
          <Text style={{ width: 4 }}>:</Text>
          <Text style={{ flex: 1 }}>
            {data.DataPembiayaan.tenor} Bulan,- (tanggal {start.format("DD")}{" "}
            bulan {start.format("MM")} tahun {start.format("YYYY")} sampai
            dengan tanggal {end.format("DD")} bulan {end.format("MM")} tahun{" "}
            {end.format("YYYY")})
          </Text>
        </View>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>5.</Text>
          <Text style={{ width: 100 }}>Angsuran Perbulan</Text>
          <Text style={{ width: 4 }}>:</Text>
          <View
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            <Text style={{ flex: 1 }}>
              Rp. {IDRFormat(angs)},-/bulan(bayar sesuai tanggal akad kredit)
              Rincian :
            </Text>
            <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
              <Text style={{ width: 10 }}>a.</Text>
              <Text style={{ width: 100 }}>Cicilan bunga + pokok</Text>
              <Text style={{ width: 4 }}>:</Text>
              <Text style={{ flex: 1 }}>Rp. {IDRFormat(angsSumdan)}</Text>
            </View>
            <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
              <Text style={{ width: 10 }}>b.</Text>
              <Text style={{ width: 100 }}>b. Fee Collection</Text>
              <Text style={{ width: 4 }}>:</Text>
              <Text style={{ flex: 1 }}>
                Rp. {IDRFormat(angs - angsSumdan)}
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View style={{ marginTop: 10, marginBottom: 10 }}>
        <Text style={{ fontWeight: "bold", textAlign: "center" }}>PASAL 2</Text>
        <Text
          style={{ marginBottom: 5, fontWeight: "bold", textAlign: "center" }}
        >
          SUKU BUNGA DAN BIAYA ADMINISTRASI
        </Text>
        <Text>
          PIHAK KEDUA selaku PIHAK KEDUA diwajibkan membayar kepada BANK selaku
          PIHAK PERTAMA;
        </Text>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>1.</Text>
          <Text style={{ width: 100 }}>Suku Bunga</Text>
          <Text style={{ width: 4 }}>:</Text>
          <View style={{ flex: 1 }}>
            <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
              <Text style={{ width: 10 }}>a.</Text>
              <Text style={{ width: 100 }}>Suku bunga</Text>
              <Text style={{ width: 4 }}>:</Text>
              <Text style={{ flex: 1 }}>
                {data.DataPembiayaan.margin_bank}% ({IDRFormat(angs)})
                Anuitas/tahun
              </Text>
            </View>
            <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
              <Text style={{ width: 10 }}>b.</Text>
              <Text style={{ flex: 1 }}>
                Pembayaran Cicilan tersebut WAJIB dibayarkan pada tanggal 25
                (Dua Puluh Lima) setiap bulannya.{" "}
              </Text>
            </View>
          </View>
        </View>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>2.</Text>
          <Text style={{ width: 100 }}>Administrasi</Text>
          <Text style={{ width: 4 }}>:</Text>
          <Text style={{ flex: 1 }}>
            PIHAK KEDUA wajib membayar biaya administrasi sebesar{" "}
            {data.DataPembiayaan.by_admin_bank}% dari nilai plafon.
          </Text>
        </View>
      </View>

      <View style={{ marginTop: 10, marginBottom: 10 }}>
        <Text style={{ fontWeight: "bold", textAlign: "center" }}>PASAL 3</Text>
        <Text
          style={{ marginBottom: 5, fontWeight: "bold", textAlign: "center" }}
        >
          AGUNAN KREDIT
        </Text>

        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>1.</Text>
          <View
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            <Text>
              Untuk menjamin pembayaran kembali dan sebagaimana mestinya atas
              hutang PIHAK KEDUA kepada PIHAK PERTAMA berikut
              kewajiban-kewajiban lainnya yang karena sebab apapun wajib dibayar
              oleh PIHAK KEDUA, dengan ini PIHAK KEDUA menyerahkan barang
              jaminan yaitu berupa :
            </Text>
            <View style={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <Text style={{ width: 10 }}>{">"}</Text>
              <Text style={{ flex: 1 }}>
                Asli SK Pensiun Nomor :{" "}
                <Text style={{ fontWeight: "bold" }}>
                  {data.nomor_sk_pensiun}
                </Text>
              </Text>
            </View>
            <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
              <Text style={{ width: 10 }}>{">"}</Text>
              <Text style={{ flex: 1 }}>
                Bilamana dikemudian hari barang-barang agunan yang diserahkan
                sebagaimana ayat 1(satu) pasal ini dan atau
                perjanjian-perjanjian lainnya yang merupakan satu kesatuan
                dengan perjanjian ini musnah, hilang dan atau berkurang nilai
                ekonomis atau jumlahnya, maka berdasarkan prinsip hukum jaminan
                atas hutang piutang pasal 1331 dan pasal 1332 KUHPerdata,
                DEBITUR setuju dan bersedia menyerahkan seluruh harta kekayaan
                DEBITUR baik benda bergerak maupun benda tidak bergerak, baik
                yang sudah ada maupun dikemudian hari aka nada sebagai pengganti
                guna menjamin pelunasan seluruh hutang DEBITUR pada BANK dan
                atas agunan tersebut akan dilakukan pengikatan agunan sesuai
                ketentuan, dan DEBITUR bersedia melakukan penjualan agunan
                pengganti secara sukarela, baik dilakukan sendiri maupun bersama
                dengan BANK.
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View style={{ marginTop: 10, marginBottom: 10 }}>
        <Text style={{ fontWeight: "bold", textAlign: "center" }}>PASAL 4</Text>
        <Text
          style={{ marginBottom: 5, fontWeight: "bold", textAlign: "center" }}
        >
          PEMBAYARAN ANGSURAN
        </Text>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>1.</Text>
          <View style={{ flex: 1 }}>
            <Text>
              Semua pembayaran angsuran berdasarkan perjanjian ini, dapat
              dilakukan PIHAK KEDUA melalui mitra bantuan potong pembayaran
              pensiunan yang telah bekerja sama dengan PIHAK PERTAMA.
            </Text>
          </View>
        </View>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>2.</Text>
          <View style={{ flex: 1 }}>
            <Text>
              PARA PIHAK setuju apabila tanggal pembayaran angsuran jatuh pada
              hari libur maka pembayaran bunga/angsuran wajib dilakukan oleh
              PIHAK KEDUA pada hari kerja sebelumnya.
            </Text>
          </View>
        </View>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>3.</Text>
          <View style={{ flex: 1 }}>
            <Text>
              Untuk setiap pembayaran angsuran, PIHAK KEDUA setuju untuk
              menyimpan bukti pembayaran.
            </Text>
          </View>
        </View>
      </View>

      <View style={{ marginTop: 10, marginBottom: 10 }}>
        <Text style={{ fontWeight: "bold", textAlign: "center" }}>PASAL 5</Text>
        <Text
          style={{ marginBottom: 5, fontWeight: "bold", textAlign: "center" }}
        >
          PENGAKUAN HUTANG
        </Text>
        <Text>
          Sehubungan dengan segala sesuatu yang diuraikan pada pasal-pasal
          sebelumnya, maka PIHAK KEDUA, sekarang dan untuk dikemudian hari
          mengaku secara sah telah berhutang pada PIHAK PERTAMA. Sejumlah Hutang
          dari waktu ke waktu yang terhutang oleh PIHAK KEDUA kepada PIHAK
          PERTAMA, cukup dibuktikan dengan suatu pernyataan tertulis serta
          didukung dengan bukti-bukti lain, catatan-catatan atau pembukuan PIHAK
          PERTAMA, pernyataan, bukti-bukti, dan catatan-catatan menjadi alat
          bukti yang sah serta mengikat PIHAK KEDUA, dan merupakan satu kesatuan
          yang tidak dapat terpisahkan dari perjanjian ini.
        </Text>
      </View>

      <View style={{ marginTop: 10, marginBottom: 10 }}>
        <Text style={{ fontWeight: "bold", textAlign: "center" }}>PASAL 6</Text>
        <Text
          style={{ marginBottom: 5, fontWeight: "bold", textAlign: "center" }}
        >
          PELUNASAN LEBIH AWAL
        </Text>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>1.</Text>
          <View style={{ flex: 1 }}>
            <Text>
              Dalam hal End User melakukan pelunasan dipercepat baik sebagian
              maupun seluruh kewajibannya, maka KOPERASI segera meneruskan
              pembayaran dipercepat berikut seluruh kewajiban terhutang End User
              tersebut kepada PT BPR SINAR TERANG berdasarkan Perjanjian
              Kerjasama dan Perjanjian Kredit ini selambat-lambatnya 7 (Tujuh)
              hari kerja sejak terjadinya pelunasan dipercepat oleh End User.
            </Text>
          </View>
        </View>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>2.</Text>
          <View style={{ flex: 1 }}>
            <Text>
              Dalam hal pelunasan dipercepat yang dilakukan oleh End User, BANK
              mengenakan penalti sebesar 3 (tiga) kali angsuran kedepan.
            </Text>
          </View>
        </View>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>3.</Text>
          <View style={{ flex: 1 }}>
            <Text>
              Dalam hal pelunasan dipercepat karena penambahan (Top Up)
              Fasilitas Kredit di BANK dikenakan penalti sebesar 1 (satu) kali
              bunga berjalan.
            </Text>
          </View>
        </View>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>4.</Text>
          <View style={{ flex: 1 }}>
            <Text>
              Dalam hal pelunasan dipercepat karena End User meninggal dunia
              Fasilitas Kredit di BANK tidak dikenakan penalti.
            </Text>
          </View>
        </View>
      </View>

      <View style={{ marginTop: 10, marginBottom: 10 }}>
        <Text style={{ fontWeight: "bold", textAlign: "center" }}>PASAL 7</Text>
        <Text
          style={{ marginBottom: 5, fontWeight: "bold", textAlign: "center" }}
        >
          KEWAJIBAN PIHAK KEDUA
        </Text>
        <Text>
          Selama berlakunya perjanjian kredit ini, PIHAK KEDUA berjanji dan
          menyetujui serta mengikatkan diri untuk :
        </Text>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>1.</Text>
          <Text style={{ flex: 1 }}>
            Mengijinkan dan menyetujui wakil-wakil dari PIHAK PERTAMA dan atau
            orang-orang yang ditunjuk oleh PIHAK PERTAMA, sewaktu-waktu dan pada
            jam kerja, untuk bertemu dengan PIHAK KEDUA.
          </Text>
        </View>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>2.</Text>
          <Text style={{ flex: 1 }}>
            Melaporkan secara tertulis kepada PIHAK PERTAMA setiap perubahan
            data pribadi PIHAK KEDUA antara lain mengenai perubahan alamat
            rumah, alamat kerja, no telepon rumah/kantor, no handphone,
            perubahan usaha dan lain-lain dan Kredit yang telah disetujui tidak
            boleh dipergunakan untuk tujuan lain.
          </Text>
        </View>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>3.</Text>
          <Text style={{ flex: 1 }}>
            Menggunakan fasilitas kredit sesuai dengan tujuan penggunaan yang
            telah disampaikan pada saat permohonan kredit.
          </Text>
        </View>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>4.</Text>
          <Text style={{ flex: 1 }}>
            PIHAK KEDUA berkewajiban untuk menanggung semua biaya-biaya
            penyelesaian kredit yang timbul sehubungan dengan penyelesaian
            kredit ini.
          </Text>
        </View>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>5.</Text>
          <Text style={{ flex: 1 }}>
            PIHAK KEDUA berkewajiban untuk turut serta dalam Asuransi jiwa.
          </Text>
        </View>
      </View>

      <View style={{ marginTop: 10, marginBottom: 10 }}>
        <Text style={{ fontWeight: "bold", textAlign: "center" }}>PASAL 8</Text>
        <Text
          style={{ marginBottom: 5, fontWeight: "bold", textAlign: "center" }}
        >
          CIDERA JANJI
        </Text>
        <Text>
          Keadaan-keadaan dibawah ini merupakan sikap/tindakan cidera
          janji/wanprestasi yang dilakukan oleh PIHAK KEDUA dalam melakukan
          perjanjian kredit.
        </Text>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>a.</Text>
          <Text style={{ flex: 1 }}>
            Apabila keterangan, dokumen-dokumen pendukung yang diterima dari
            PIHAK KEDUA sehubungan dengan permohonan kredit ternyata tidak
            benar/palsu sehingga menyesatkan bagi PIHAK PERTAMA dikemudian hari.
          </Text>
        </View>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>b.</Text>
          <Text style={{ flex: 1 }}>
            KEDUA tidak patuh dalam melakukan pembayaran angsuran denda dan
            biaya-biaya lain pada saat jatuh tempo sesuai perjanjian, maka hal
            tersebut cukup membuktikan PIHAK KEDUA lalai dalam melaksanakan
            kewajibannya.
          </Text>
        </View>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>c.</Text>
          <Text style={{ flex: 1 }}>
            PIHAK KEDUA mempergunakan dana kredit yang diterima dari PIHAK
            PERTAMA untuk tujuan selain yang telah tertulis dalam pasal 1
            mengenai tujuan penggunaan kredit.
          </Text>
        </View>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>d.</Text>
          <Text style={{ flex: 1 }}>
            PIHAK KEDUA tidak memberikan dan atau memperbaharui
            perubahan/tambahan informasi-informasi PIHAK KEDUA yang cukup
            penting antara lain : data-data yang bisa mempengaruhi kelancaran
            pembayaran utang PIHAK KEDUA kepada PIHAK PERTAMA.
          </Text>
        </View>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>e.</Text>
          <Text style={{ flex: 1 }}>
            Kejadian dari keadaan pasal 8 butir (a) sampai dengan (d) diatas
            dapat mengakibatkan PIHAK PERTAMA melakukan tuntutan terhadap PIHAK
            KEDUA, baik perdata maupun pidana guna pemenuhan kewajiban PIHAK
            KEDUA terhadap pembayaran kredit ini.
          </Text>
        </View>
      </View>

      <View style={{ marginTop: 10, marginBottom: 10 }}>
        <Text style={{ fontWeight: "bold", textAlign: "center" }}>PASAL 9</Text>
        <Text
          style={{ marginBottom: 5, fontWeight: "bold", textAlign: "center" }}
        >
          BERAKHIRNYA PERJANJIAN
        </Text>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>1.</Text>
          <Text style={{ flex: 1 }}>
            Perjanjian berlaku sejak tanggal penandatanganan dan akan berakhir
            sampai dengan jatuh tempo pembayaran bunga/angsuran yang terakhir,
            sebagaimana dimuat dalam jadwal pembayaran angsuran.
          </Text>
        </View>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>2.</Text>
          <View
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 1,
            }}
          >
            <Text>
              Menyimpang dari ayat 1 dan diluar ketentuan pasal 6, maka
              perjanjian ini akan berakhir sebelum jatuh tempo apabila terjadi
              keadaan sebagai berikut :
            </Text>
            <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
              <Text style={{ width: 10 }}>a.</Text>
              <View style={{ flex: 1 }}>
                <Text>
                  Terjadi cidera janji sebagaimana diatur didalam pasal 8;
                </Text>
              </View>
            </View>
            <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
              <Text style={{ width: 10 }}>b.</Text>
              <View style={{ flex: 1 }}>
                <Text>
                  PIHAK KEDUA meninggal dunia atau ditaruh dibawah pengampuan
                  (order curatele gesteld) atau karena sebab apapun tidak cakap
                  atau berwenang lagi untuk melakukan tindakan pengurusan atau
                  pemilikan atas harta kekayaan, baik sebagian atau seluruhnya.
                </Text>
              </View>
            </View>
            <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
              <Text style={{ width: 10 }}>c.</Text>
              <View style={{ flex: 1 }}>
                <Text>
                  PIHAK KEDUA tidak melaksanakan kewajiban-kewajiban dan
                  melanggar pernyataan-pernyataan sebagaimana ditentukan dalam
                  perjanjian ini.
                </Text>
              </View>
            </View>
          </View>
        </View>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>3.</Text>
          <View
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 1,
            }}
          >
            <Text>
              Dengan berakhirnya perjanjian berdasarkan ayat 2 maka PIHAK
              PERTAMA berhak untuk;
            </Text>
            <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
              <Text style={{ width: 10 }}>a.</Text>
              <View style={{ flex: 1 }}>
                <Text>
                  Menyatakan seluruh jumlah hutang yang masih belum dibayarkan
                  menjadi jatuh tempo dan harus segera dibayar dan seberapa
                  perlu melakukan tindakan hukum melalui pengadilan untuk
                  memaksa pelaksanaan kewajiban oleh PIHAK KEDUA untuk
                  mendapatkan kembali dari PIHAK KEDUA seluruh jumlah hutang
                  berikut semua biaya kerugian yang diderita atau dikeluarkan
                  oleh BANK.
                </Text>
              </View>
            </View>
            <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
              <Text style={{ width: 10 }}>b.</Text>
              <View style={{ flex: 1 }}>
                <Text>
                  Maka sisa pinjaman yang ada dapat diperhitungkan dengan cara
                  mengkliem ke asuransi yang terdaftar untuk menyelesasikan sisa
                  pinjaman PIHAK KEDUA.
                </Text>
              </View>
            </View>
            <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
              <Text style={{ width: 10 }}>c.</Text>
              <View style={{ flex: 1 }}>
                <Text>
                  Melakukan segala perhitungan administrasi untuk dapat
                  menyelesaikan sisa pinjaman PIHAK KEDUA.
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      <View style={{ marginTop: 10, marginBottom: 10 }}>
        <Text style={{ fontWeight: "bold", textAlign: "center" }}>
          PASAL 10
        </Text>
        <Text
          style={{ marginBottom: 5, fontWeight: "bold", textAlign: "center" }}
        >
          KETENTUAN LAIN
        </Text>
        <Text>
          Sebelum PIHAK PERTAMA mengambil tindakan yang dapat mengakhiri suatu
          perjanjian sesuai pasal 9, maka PIHAK PERTAMA sebelumnya dapat
          melakukan;
        </Text>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>a.</Text>
          <Text style={{ flex: 1 }}>
            Peringatan secara tertulis terhadap PIHAK KEDUA yang bertujuan agar
            PIHAK KEDUA memenuhi kewajiban seperti yang sudah diatur dalam pasal
            1.
          </Text>
        </View>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>b.</Text>
          <View
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 1,
            }}
          >
            <Text>
              Setiap keterlambatan pembayaran bunga cicilan sejak tanggal jatuh
              tempo, maka PIHAK KEDUA akan diberikan teguran sebagai berikut :
            </Text>
            <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
              <Text style={{ width: 10 }}>{">"}</Text>
              <View style={{ flex: 1 }}>
                <Text>
                  Keterlambatan 1 minggu akan dikenakan Surat Teguran (ST 1)
                </Text>
              </View>
            </View>
            <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
              <Text style={{ width: 10 }}>{">"}</Text>
              <View style={{ flex: 1 }}>
                <Text>
                  Keterlambatan 2 minggu akan dikenakan Surat Teguran (ST 2)
                </Text>
              </View>
            </View>
            <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
              <Text style={{ width: 10 }}>{">"}</Text>
              <View style={{ flex: 1 }}>
                <Text>
                  Keterlambatan 3 minggu akan dikenakan Surat Teguran (ST 3)
                </Text>
              </View>
            </View>
          </View>
        </View>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>c.</Text>
          <Text style={{ flex: 1 }}>
            PIHAK PERTAMA wajib melaporkan kredit ini kedalam Sistem Layanan
            Informasi Keuangan (SLIK), yang mana hal tersebut sesuai dengan POJK
            No : 64/POJK.03/2020.
          </Text>
        </View>
      </View>

      <View style={{ marginTop: 10, marginBottom: 10 }}>
        <Text style={{ fontWeight: "bold", textAlign: "center" }}>
          PASAL 11
        </Text>
        <Text
          style={{ marginBottom: 5, fontWeight: "bold", textAlign: "center" }}
        >
          UNIT PELAYANAN NASABAH
        </Text>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>1.</Text>
          <Text style={{ flex: 1 }}>
            PIHAK PERTAMA akan berusaha memberikan semua informasi yang penting
            untuk diketahui oleh PIHAK KEDUA dengan transparan.
          </Text>
        </View>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>2.</Text>
          <View
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 1,
            }}
          >
            <Text>
              Apabila PIHAK KEDUA mempunyai keluhan ataupun saran maka dapat
              disampaikan kepada unit pelayanan nasabah (Customer Service) PIHAK
              PERTAMA:
            </Text>
            <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
              <Text style={{ width: 10 }}>a.</Text>
              <View style={{ flex: 1 }}>
                <Text>
                  Melalui telepon kekantor yaitu di No. (021) 22101111 atau bisa
                  juga di No. (021) 89455528.
                </Text>
              </View>
            </View>
            <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
              <Text style={{ width: 10 }}>b.</Text>
              <View style={{ flex: 1 }}>
                <Text>
                  Melalui email kantor dengan alamat email ptbprst@gmail.com.
                </Text>
              </View>
            </View>
            <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
              <Text style={{ width: 10 }}>c.</Text>
              <View style={{ flex: 1 }}>
                <Text>Melalui surat pos.</Text>
              </View>
            </View>
            <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
              <Text style={{ width: 10 }}>d.</Text>
              <View style={{ flex: 1 }}>
                <Text>
                  Mengisi form pengaduan di kantor BANK dengan alamat Jl.
                  Bulevar Selatan Blok UA No. 05 (Ruko Emerald Commercial)
                  Summarecon Bekasi, Kelurahan Marga Mulya, Kecamatan Bekasi
                  Utara, Kota Bekai 17142.
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      <View style={{ marginTop: 10, marginBottom: 10 }}>
        <Text style={{ fontWeight: "bold", textAlign: "center" }}>
          PASAL 12
        </Text>
        <Text
          style={{ marginBottom: 5, fontWeight: "bold", textAlign: "center" }}
        >
          HUKUM YANG DIPAKAI DAN YURISDIKSI PENGADILAN
        </Text>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>1.</Text>
          <Text style={{ flex: 1 }}>
            Perjanjian ini tunduk pada Hukum yang berlaku di Negara Kesatusn
            Republik Indonesia.
          </Text>
        </View>
        <View style={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Text style={{ width: 10 }}>2.</Text>
          <Text style={{ flex: 1 }}>
            Apabila ada perselisihan akibat pelaksanaan perjanjian ini, maka
            kedua belah pihak akan menyelesaikan secara musyawarah, namun jika
            tidak tercapai penyelesaian maka para pihak sepakat untuk memilih
            Lembaga Alternatif Penyelesaian Sengketa (LAPS) di Sektor Jasa
            Keuangan (SJK) atau memilih tempat kediaman hukum yang tetap dan
            tidak berubah dikantor Panitera Pengadilan Negeri BANDUNG, dengan
            tidak mengurangi hak PIHAK PERTAMA untuk mengajukan
            tuntutan-tuntutan hukum terhadap PIHAK KEDUA atas tindakan
            wanprestasi. Dihadapan pengadilan-pengadilan yang berwenang sesuai
            dengan asas kompetensi relatif dengan mengacu kepada ketentuan hukum
            yang berlaku.
          </Text>
        </View>
      </View>

      <Text>
        Demikian Perjanjian ini dibuat dan ditandatangani di Bandung pada
        tanggal tersebut diatas oleh para pihak.
      </Text>

      <View style={{ marginTop: 20 }}>
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            gap: 8,
            textAlign: "center",
            alignItems: "flex-end",
          }}
        >
          <View style={{ flex: 1 }}>
            <Text>PIHAK PERTAMA</Text>
            <View style={{ height: 70 }}></View>
            <Text style={{ textDecoration: "underline" }}>
              NANDANG HERMAWAN
            </Text>
            <Text>Direktur Pengelola</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text>PIHAK KEDUA</Text>
            <View style={{ height: 70 }}>
              <Text style={{ fontSize: 7, opacity: 60, marginTop: 20 }}>
                Materai 10.000
              </Text>
            </View>
            <Text style={{ textDecoration: "underline" }}>{data.nama}</Text>
            <Text>Debitur</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text></Text>
            <View style={{ height: 70 }}></View>
            <Text style={{ textDecoration: "underline" }}>
              {data.DataPengajuanPasangan.nama_pasangan}
            </Text>
            <Text>Avalis (Ahliwaris)</Text>
          </View>
        </View>
      </View>
    </Page>
  );
}
