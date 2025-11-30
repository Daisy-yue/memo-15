function addMemo() {
    const input = document.getElementById("memoInput");
    const text = input.value.trim();
    if (!text) return;

    const li = document.createElement("li");
    li.textContent = text;

    document.getElementById("memoList").appendChild(li);
    input.value = "";
}
