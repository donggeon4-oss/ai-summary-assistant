async function generate(mode) {
  const input = document.getElementById("input").value;
  const length = document.getElementById("length").value;
  const output = document.getElementById("output");

  output.innerText = "😊 따뜻하게 정리 중입니다... 잠시만 기다려주세요!";

  try {
    const response = await fetch("/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userInput: input, mode, length })
    });

    const data = await response.json();

    // 여기서 undefined 방지
    if (!data || !data.result) {
      output.innerText = "⚠️ 결과를 불러오지 못했습니다. 다시 시도해주세요!";
      return;
    }

    output.innerText = data.result;

    // 자동 스크롤
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });

  } catch (err) {
    output.innerText = "⚠️ 서버와 통신 중 문제가 발생했습니다.";
    console.error(err);
  }
}

function copyOutput() {
  const text = document.getElementById("output").innerText;
  navigator.clipboard.writeText(text);
  alert("📋 복사 완료!");
}
