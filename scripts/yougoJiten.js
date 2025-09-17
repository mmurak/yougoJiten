class GlobalManager {
	constructor() {
		this.textEntry = document.getElementById("TextEntry");
		this.textEntry.addEventListener("focus", () => {this.textEntry.select();});
		this.indexSearch = document.getElementById("IndexSearch");
		this.indexSearch.addEventListener("click", searchIndex);
		this.eraseEntry = document.getElementById("EraseEntry");
		this.eraseEntry.addEventListener("click", eraseTextEntry);
		this.textEntry.addEventListener("keydown", (evt) => {
			if (evt.key === "Enter" && !evt.isComposing) {
				evt.preventDefault();
				searchIndex();
				this.textEntry.focus();
			}
		});
		document.addEventListener("keydown", (evt) => {
			if (evt.key == "Escape") {
				eraseTextEntry();
			}
		});
		this.toRight = document.getElementById("ToRight");
		this.toRight.addEventListener("click", (evt) => {
			if (evt.target.value == "")  return;
			windowOpen(evt.target.value, "検索結果");
			this.toRight.selectedIndex = 0;
		});
		this.column = document.getElementById("Column");
		this.column.addEventListener("click", (evt) => {
			if (evt.target.value == "")  return;
			windowOpen(evt.target.value, "検索結果");
			this.column.selectedIndex = 0;
		});
		this.toLeft = document.getElementById("ToLeft");
		this.toLeft.addEventListener("click", (evt) => {
			if (evt.target.value == "")  return;
			windowOpen(evt.target.value, "検索結果");
			this.toLeft.selectedIndex = 0;
		});
		//
	}
}
const G = new GlobalManager();
const R = new RegulatorNeo();
G.textEntry.focus();

//checker();		// Invoke this function when index.js is modified.

function checker() {
	for(let i = 6; i < index.length-1; i++) {
		if (R.compare(index[i], index[i+1]) >= 0) {
			console.log(i + "???" + index[i] + ":" + index[i+1]);
		}
	}
	console.log("Check finished.");
}

function searchIndex() {
	let target = G.textEntry.value;
	target = target.replace(/[ァ-ン]/g, (s) => {
		return String.fromCharCode(s.charCodeAt(0) - 0x60);
	});
	target = target.replaceAll(/\s|ー|・/g, "");
	if (target.length == 0) return;
	let idx = index.length - 1;
	while (R.compare(target, index[idx]) < 0) {
		idx--;
	}
	windowOpen(idx, "検索結果");
}

function eraseTextEntry() {
	G.textEntry.value = "";
	G.textEntry.focus();
}

function windowOpen(frame, title) {
	window.open(baseURL+frame, title);
	G.textEntry.focus();
}

function isElementFocused(elem) {
	return document.activeElement === elem && document.hasFocus();
}
