// function toggleFavCount() {
//             let count = document.getElementById("fav-count-mobile");
//             count.classList.toggle("hidden");
//         }



function makeCall(name, number) {
  const historyContainer = document.querySelector(".call-history-list"); 

  const wrapper = document.createElement("div");
  wrapper.className =
    "flex items-center justify-between bg-[#FAFAFA] p-6 rounded-2xl mb-2";

  // left side (name + number)
  const left = document.createElement("div");
  const h3 = document.createElement("h3");
  h3.className = "text-lg font-semibold font-inter mb-1";
  h3.textContent = name;

  const p = document.createElement("p");
  p.className = "text-lg font-hind text-[#5C5C5C]";
  p.textContent = number;

  left.appendChild(h3);
  left.appendChild(p);

  // right side (time)
  const now = new Date();
  const time = now.toLocaleTimeString(); // e.g. 11:36:58 AM
  const right = document.createElement("p");
  right.className = "text-lg font-hind";
  right.innerHTML = `<span>${time}</span>`;

  wrapper.appendChild(left);
  wrapper.appendChild(right);

  // সর্বশেষ কল সবসময় উপরে দেখানোর জন্য prepend
  historyContainer.prepend(wrapper);
}

// Clear বাটনের জন্য
function clearHistory() {
  const historyContainer = document.querySelector(".call-history-list");
  historyContainer.innerHTML = "";
}

// Clear বাটনে event listener
document.addEventListener("DOMContentLoaded", () => {
  const clearBtn = document.querySelector(".clear-history-btn");
  if (clearBtn) {
    clearBtn.addEventListener("click", clearHistory);
  }
});
