// ===== 스크롤 시 헤더 스타일 변경 =====
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// ===== 모바일 내비게이션 토글 =====
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
const navLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// ===== 스크롤 등장 애니메이션 =====
const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((el) => observer.observe(el));

// ===== 프로젝트 상세 모달 =====
const projectData = {
  1: {
    tag: "Project 01",
    title: "계절 로스팅 아카이브",
    img: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=900&q=80",
    desc: "매 계절의 온도와 분위기에 어울리는 싱글 오리진 원두를 선별해 직접 로스팅하고, 향미 노트와 홈브루잉 레시피 카드를 함께 제공합니다.",
    points: [
      "분당 1회 이상 소량 로스팅으로 신선함 유지",
      "산미·바디감·향미를 한눈에 보는 테이스팅 카드 제공",
      "원두 200g / 드립백 구성으로 간편하게 즐길 수 있음"
    ]
  },
  2: {
    tag: "Project 02",
    title: "주말 핸드드립 & 테이스팅",
    img: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80",
    desc: "커피를 사랑하는 분들과 함께하는 소규모 주말 워크숍입니다. 추출 도구의 기초부터 물 온도, 분쇄도에 따른 맛의 변화를 직접 경험해 보세요.",
    points: [
      "매주 토요일 오후, 최대 6명 소규모 진행",
      "제철 원두 3종 비교 테이스팅 포함",
      "수강생 전원 하우스 블렌드 드립백 증정"
    ]
  },
  3: {
    tag: "Project 03",
    title: "동네 작가 미니 갤러리",
    img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80",
    desc: "카페 우의 공간이 지역 예술가들의 작은 전시장이 됩니다. 계절마다 새로운 일러스트, 사진, 캘리그래피 작품을 소개합니다.",
    points: [
      "2개월 단위 상설 미니 전시 운영",
      "작품 감상과 함께 즐길 수 있는 콜라보 시즌 음료",
      "엽서·포스터 등 소량 아트 굿즈 소개"
    ]
  }
};

const modalBackdrop = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalImg = document.getElementById("modalImg");
const modalTag = document.getElementById("modalTag");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalPoints = document.getElementById("modalPoints");

document.querySelectorAll(".project-detail-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.dataset.project;
    const item = projectData[id];
    if (!item) return;

    modalImg.src = item.img;
    modalImg.alt = item.title;
    modalTag.textContent = item.tag;
    modalTitle.textContent = item.title;
    modalDesc.textContent = item.desc;
    modalPoints.innerHTML = item.points.map((p) => `<li>${p}</li>`).join("");

    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});

function closeModal() {
  modalBackdrop.classList.remove("open");
  modalBackdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modalBackdrop.classList.contains("open")) {
    closeModal();
  }
});
