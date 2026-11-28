import { STUDIO_ORIGIN, STUDIO_DESTINATIONS } from "../lib/studio-links";

type DestinationKey = keyof typeof STUDIO_DESTINATIONS;
const allowedPurposes = new Set(["hero", "collection", "exhibition", "reorder", "partner"]);

const headers = {
  "Cache-Control": "no-store, max-age=0, no-transform",
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
  "X-Robots-Tag": "noindex, nofollow",
  "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
};

function isDestination(value: string | null): value is DestinationKey {
  return value !== null && Object.prototype.hasOwnProperty.call(STUDIO_DESTINATIONS, value);
}

type FallbackContext = {
  label: string;
  guidance: string;
  subject: string;
  fields: readonly string[];
  actionLabel: string;
  backHref: string;
  backLabel: string;
};

const displayBack = { backHref: "/display#display-inquiry", backLabel: "진열대 제작 안내로 돌아가기" };
const homeBack = { backHref: "/", backLabel: "공개몰 홈" };
const productionAction = "이메일로 제작 문의";
const productionFields = ["제품명:", "크기(mm):", "수량:", "필요한 인쇄면:", "희망 사용일:", "추가 요청사항:"] as const;
const fallbackContexts: Record<DestinationKey, FallbackContext> = {
  products: {
    label: "상품 선택·제작 문의",
    guidance: "관심 있는 상품 종류와 제작 조건을 알려주세요. 이메일로 제작 가능 여부를 검토합니다.",
    subject: "커스텀브로 상품 제작 문의", fields: ["관심 상품:", ...productionFields],
    actionLabel: productionAction, ...homeBack,
  },
  keyring: {
    label: "아크릴 키링 제작 문의",
    guidance: "키링 크기, 도형, 수량, 단면·양면 인쇄 및 희망 사용일을 알려주세요. 기존 시안이 있다면 이메일에 첨부할 수 있습니다.",
    subject: "커스텀브로 아크릴 키링 제작 문의",
    fields: ["키링 크기(mm):", "도형·모양:", "수량:", "인쇄 방향(단면/양면):", "희망 사용일:", "추가 요청사항:"],
    actionLabel: productionAction, backHref: "/acrylic-keyring", backLabel: "키링 제작 안내로 돌아가기",
  },
  display: {
    label: "맞춤 진열대 제작 문의",
    guidance: "진열할 제품의 크기, 수량, 필요한 인쇄면 및 희망 사용일을 알려주세요. 구조와 실제 제작 조건을 검토합니다.",
    subject: "커스텀브로 맞춤 진열대 제작 문의", fields: productionFields,
    actionLabel: productionAction, ...displayBack,
  },
  consultation: {
    label: "제작 상담",
    guidance: "제품 크기, 수량, 필요한 인쇄면 및 희망 사용일을 함께 알려주세요.",
    subject: "Custombro acrylic production inquiry", fields: productionFields,
    actionLabel: productionAction, ...displayBack,
  },
  requests: {
    label: "기존 제작 요청·답변 확인",
    guidance: "온라인 요청 내역은 현재 조회할 수 없습니다. 기존 접수번호와 확인할 내용을 알려주세요. 새 제작 요청을 제출할 필요는 없습니다.",
    subject: "커스텀브로 기존 제작 요청 확인", fields: ["기존 접수번호:", "확인할 내용:"],
    actionLabel: "이메일로 기존 요청 문의", ...homeBack,
  },
  guestRequests: {
    label: "비회원 제작 요청 확인",
    guidance: "비회원 요청 조회는 현재 이용할 수 없습니다. 기존 접수번호와 확인할 내용을 알려주세요. 비밀번호나 조회용 비밀 코드는 이메일에 적지 마세요.",
    subject: "커스텀브로 비회원 제작 요청 확인", fields: ["기존 접수번호:", "확인할 내용:"],
    actionLabel: "이메일로 비회원 요청 문의", ...homeBack,
  },
  support: {
    label: "고객 문의·A/S",
    guidance: "기존 접수번호가 있다면 함께 적고, 문의 내용이나 제품의 문제를 알려주세요. 필요한 경우 제품 사진을 첨부할 수 있습니다.",
    subject: "커스텀브로 고객 문의·A/S", fields: ["기존 접수번호(있는 경우):", "문의·A/S 내용:"],
    actionLabel: "이메일로 고객 문의", ...homeBack,
  },
};
const purposeContexts: Record<string, Pick<FallbackContext, "label" | "guidance" | "subject" | "fields">> = {
  hero: {
    label: "한 병 진열대 상담",
    guidance: "주력 제품 한 병의 크기와 수량, 원하는 진열 방식과 인쇄면을 알려주세요.",
    subject: "커스텀브로 한 병 진열대 상담",
    fields: ["제품명:", "용기 크기(mm):", "진열대 수량:", "인쇄면:", "희망 사용일:", "추가 요청사항:"],
  },
  collection: {
    label: "라인업·세트 진열대 상담",
    guidance: "함께 진열할 제품별 크기와 개수, 배열 순서 및 제작 수량을 알려주세요.",
    subject: "커스텀브로 라인업 진열대 상담",
    fields: ["제품별 크기(mm)·개수:", "배열 순서:", "진열대 수량:", "인쇄면:", "희망 사용일:", "추가 요청사항:"],
  },
  exhibition: {
    label: "박람회·팝업·매장 진열 상담",
    guidance: "설치 공간의 크기, 진열 제품, 이동·조립 조건과 행사 일정을 알려주세요.",
    subject: "커스텀브로 전시 진열대 상담",
    fields: ["설치 공간 크기(mm):", "진열 제품·수량:", "이동·조립 조건:", "행사 일정:", "추가 요청사항:"],
  },
  reorder: {
    label: "기존 디자인 재주문·교체판 상담",
    guidance: "기존 제작물 또는 접수번호, 추가 수량이나 교체가 필요한 부분을 알려주세요. 기존 규격과 호환 여부를 검토합니다.",
    subject: "커스텀브로 재주문·교체판 상담",
    fields: ["기존 제작물·접수번호:", "추가 수량:", "교체할 부분:", "희망 사용일:", "추가 요청사항:"],
  },
  partner: {
    label: "브랜드·대행사 제작 파트너 상담",
    guidance: "브랜드별 사양과 예상 수량, 프로젝트 일정 및 반복 제작 조건을 알려주세요.",
    subject: "커스텀브로 제작 파트너 상담",
    fields: ["브랜드·프로젝트:", "제품별 사양:", "예상 수량:", "일정:", "반복 제작 조건:", "추가 요청사항:"],
  },
};

function fallbackResponse(to: DestinationKey, purpose: string | null): Response {
  // Destination and optional purpose have already passed fixed allowlists.
  // No arbitrary query text, customer data or upstream HTML is rendered.
  const base = fallbackContexts[to];
  const context = to === "consultation" && purpose !== null
    ? { ...base, ...purposeContexts[purpose] }
    : base;
  const mailto = "mailto:custombro365@gmail.com?subject=" + encodeURIComponent(context.subject)
    + "&amp;body=" + encodeURIComponent(context.fields.join("\r\n") + "\r\n");
  const back = context.backHref === "/"
    ? ""
    : `<a href="${context.backHref}">${context.backLabel}</a>`;
  const html = `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>커스텀브로 온라인 설계 서비스 안내</title>
<style>
*{box-sizing:border-box}body{font-family:system-ui,"Noto Sans KR",sans-serif;background:#f5f6f0;color:#213b31;margin:0;min-height:100vh;display:grid;place-items:center;padding:20px}
main{width:min(100%,560px);background:white;border:1px solid #cbd6c8;border-radius:16px;padding:clamp(24px,5vw,44px);box-shadow:0 12px 38px #1e352014}
small{letter-spacing:.12em;font-weight:750;color:#5b7664}h1{font-size:clamp(23px,4vw,32px);line-height:1.35}h2{font-size:18px;line-height:1.45;margin:18px 0 0}p{line-height:1.85;color:#4c6357}
a{display:inline-flex;align-items:center;justify-content:center;padding:12px 16px;border-radius:8px;border:1px solid #436450;color:#2c4b37;text-decoration:none;min-height:44px;font-weight:650}
a.primary{background:#294b3b;color:white}nav{display:flex;flex-wrap:wrap;gap:10px;margin-top:26px}.email{word-break:break-all}
</style></head>
<body><main><small>CUSTOMBRO · ACRYLIC STUDIO</small>
<h1>온라인 설계 서비스는 준비 중입니다.</h1>
<p>현재 스튜디오 이용이 제한되었거나 연결 상태를 확인하지 못했습니다. 설계·저장·견적·주문이 정상 이용 가능하다고 안내하지 않겠습니다.</p>
<h2>${context.label}</h2>
<p>${context.guidance}</p>
<p>문의만으로 확정 견적이나 제작이 시작되지는 않습니다. 이메일 앱이 열리며, 직접 발송해야 문의가 전달됩니다. 개인정보가 포함된 신분증·결제정보는 보내지 마세요.</p>
<p class="email"><strong><!--email_off-->custombro365@gmail.com<!--/email_off--></strong></p>
<nav><!--email_off--><a class="primary" href="${mailto}">${context.actionLabel}</a><!--/email_off-->${back}<a href="/">공개몰 홈</a></nav>
</main></body></html>`;
  return new Response(html, { status: 200, headers: { ...headers, "Content-Type": "text/html; charset=utf-8" } });
}

/**
 * Existing Pages Functions runtime. No persistent storage, token or extra
 * source of authority: a safe navigation check for the existing Studio only.
 */
export async function onRequest({ request }: { request: Request }): Promise<Response> {
  if (request.method !== "GET") return new Response("Method Not Allowed", { status: 405, headers: { ...headers, Allow: "GET" } });
  const url = new URL(request.url);
  const to = url.searchParams.get("to");
  const purpose = url.searchParams.get("purpose");
  const keys = [...url.searchParams.keys()];
  if (!isDestination(to) ||
      url.searchParams.getAll("to").length !== 1 ||
      keys.some(key => key !== "to" && key !== "purpose") ||
      (purpose !== null && (to !== "consultation" || !allowedPurposes.has(purpose) || url.searchParams.getAll("purpose").length !== 1))) {
    return new Response("Invalid studio destination", { status: 400, headers });
  }

  const destination = new URL(STUDIO_DESTINATIONS[to], STUDIO_ORIGIN);
  if (purpose !== null) destination.searchParams.set("purpose", purpose);

  // This is the Studio's existing public server-authority setting. An HTML
  // 200 alone is not proof that ordering is open (e.g. a public shell or a
  // stale page cache). No owner credentials or customer cookies are forwarded.
  try {
    const statusResponse = await fetch(new URL("/api/service-status", STUDIO_ORIGIN), {
      method: "GET",
      redirect: "manual",
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(4000),
      cache: "no-store",
    });
    if (statusResponse.status === 200 &&
        (statusResponse.headers.get("content-type") || "").includes("application/json")) {
      const raw: unknown = await statusResponse.json();
      if (raw && typeof raw === "object" && !Array.isArray(raw)) {
        const status = raw as Record<string, unknown>;
        if (status.maintenance === false &&
            status.isAdmin === false &&
            Number.isSafeInteger(status.revision) &&
            Number(status.revision) >= 0) {
          const page = await fetch(new URL("/start", STUDIO_ORIGIN), {
            method: "GET",
            redirect: "manual",
            headers: { Accept: "text/html" },
            signal: AbortSignal.timeout(4000),
            cache: "no-store",
          });
          if (page.status === 200 &&
              (page.headers.get("content-type") || "").includes("text/html")) {
            // Each requested route can fail independently of /start. Do not
            // redirect customers to an unavailable product, design or account page.
            if (destination.toString() !== new URL("/start", STUDIO_ORIGIN).toString()) {
              const destinationPage = await fetch(destination, {
                method: "GET",
                redirect: "manual",
                headers: { Accept: "text/html" },
                signal: AbortSignal.timeout(4000),
                cache: "no-store",
              });
              if (destinationPage.status !== 200 ||
                  !(destinationPage.headers.get("content-type") || "").includes("text/html")) {
                return fallbackResponse(to, purpose);
              }
            }
            return new Response(null, { status: 302, headers: { ...headers, Location: destination.toString() } });
          }
        }
      }
    }
  } catch {
    // Upstream inaccessible, malformed or timed out; retain the mall fallback.
  }
  return fallbackResponse(to, purpose);
}
