"use client";
import { DataDataPencairan } from "@/components/utils/Interfaces";
import dynamic from "next/dynamic";
import { LoadingOutlined } from "@ant-design/icons";
import SIBprBNM from "./SIBprBNM";
import SIBprNbp27 from "./SIBprNbp27";
import SIBprNbp28 from "./SIBprNbp28";

const SIBprSip = dynamic(() => import("@/components/views/dataPdf/SIBprSIP"), {
  ssr: false,
  loading: () => <LoadingOutlined />,
});
const SIBprDassa = dynamic(() => import("@/components/views/dataPdf/SIBprDs"), {
  ssr: false,
  loading: () => <LoadingOutlined />,
});
const SIBprST = dynamic(() => import("@/components/views/dataPdf/SIBprST"), {
  ssr: false,
  loading: () => <LoadingOutlined />,
});
const SIBprCar = dynamic(() => import("@/components/views/dataPdf/SIBprCAR"), {
  ssr: false,
  loading: () => <LoadingOutlined />,
});
const SIBprHM = dynamic(() => import("@/components/views/dataPdf/SIBprHM"), {
  ssr: false,
  loading: () => <LoadingOutlined />,
});
const SIBprBBS = dynamic(() => import("@/components/views/dataPdf/SIBprBBS"), {
  ssr: false,
  loading: () => <LoadingOutlined />,
});
const SIBprBds = dynamic(() => import("@/components/views/dataPdf/SIBprBds"), {
  ssr: false,
  loading: () => <LoadingOutlined />,
});
const SIBprHMJB = dynamic(
  () => import("@/components/views/dataPdf/SIBprHMJB"),
  {
    ssr: false,
    loading: () => <LoadingOutlined />,
  },
);

export default function CetakSI({ data }: { data: DataDataPencairan }) {
  return (
    <>
      {["BPR NBP 29", "BPR SIP"].includes(data.Bank.kode || "") && (
        <SIBprSip data={data} />
      )}
      {data.Bank.kode === "BPR BBS" && <SIBprBBS data={data} />}
      {data.Bank.kode === "BPR BBTM" && <SIBprDassa data={data} />}
      {["BPR DASSA", "BPR NBP 12", "BPR ST"].includes(data.Bank.kode || "") && (
        <SIBprDassa data={data} />
      )}
      {["BPR ST"].includes(data.Bank.kode || "") && <SIBprST data={data} />}
      {data.Bank.kode === "BPR MAB" && <SIBprBBS data={data} />}
      {data.Bank.kode === "BPR BDS" && <SIBprBds data={data} />}
      {data.Bank.kode === "BPR HM" && <SIBprHM data={data} />}
      {data.Bank.kode === "BPR BNM" && <SIBprBNM data={data} />}
      {data.Bank.kode === "BPR HASAMITRA" && <SIBprHMJB data={data} />}
      {data.Bank.kode === "KOP MAU" && <SIBprDassa data={data} />}
      {data.Bank.kode === "BPR SAGA" && <SIBprBNM data={data} />}
      {data.Bank.kode === "BANK CAR" && <SIBprCar data={data} />}
      {data.Bank.kode === "BPR DMM" && <SIBprCar data={data} />}
      {(data.Bank.kode === "KOPJASFAS" || data.Bank.kode === "KPF") && (
        <SIBprBNM data={data} />
      )}
      {["BPR NBP 28"].includes(data.Bank.kode || "") && (
        <SIBprNbp28 data={data} />
      )}
      {data.Bank.kode === "BPR NBP 27" && <SIBprNbp27 data={data} />}
    </>
  );
}
