import type { Metadata } from "next";
import OrderLookup from "../../components/order-lookup";

export const metadata: Metadata = {
  title: "주문·제작 내역 조회 | 커스텀브로",
  description: "회원 로그인 또는 비회원 조회코드로 내 제작 요청, 견적과 진행 상태를 확인하세요.",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://mall.custombro.org/order-check" },
};

// Keep existing bookmarked URL while using the same actual lookup entry.
export default OrderLookup;
