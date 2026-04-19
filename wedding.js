// Set the date we're counting down to
const countDownDate = new Date("Dec 26, 2026 12:00:00").getTime();

// Update the count down every 1 second
const x = setInterval(function() {

  // Get today's date and time
  const now = new Date().getTime();
    
  // Find the distance between now and the count down date
  const distance = countDownDate - now;
    
  // Time calculations for days, hours, minutes and seconds
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
  // Output the result in the elements
  document.getElementById("days").innerHTML = days < 10 ? "0" + days : days;
  document.getElementById("hours").innerHTML = hours < 10 ? "0" + hours : hours;
  document.getElementById("minutes").innerHTML = minutes < 10 ? "0" + minutes : minutes;
  document.getElementById("seconds").innerHTML = seconds < 10 ? "0" + seconds : seconds;
  
  document.getElementById("days-left-text").innerHTML = days;
    
  // If the count down is over
  if (distance < 0) {
    clearInterval(x);
    document.getElementById("days").innerHTML = "00";
    document.getElementById("hours").innerHTML = "00";
    document.getElementById("minutes").innerHTML = "00";
    document.getElementById("seconds").innerHTML = "00";
    document.getElementById("d-day-text").innerHTML = "두 사람의 결혼식이 시작되었습니다!";
  }
}, 1000);

// Accordion for Bank Accounts
function toggleAccount(side) {
    const body = document.getElementById('account-' + side);
    const icon = document.getElementById('caret-' + side);
    
    if (body.classList.contains('active')) {
        body.classList.remove('active');
        icon.classList.remove('ph-caret-up');
        icon.classList.add('ph-caret-down');
    } else {
        body.classList.add('active');
        icon.classList.remove('ph-caret-down');
        icon.classList.add('ph-caret-up');
    }
}

// Copy to Clipboard
function copyText(text) {
    navigator.clipboard.writeText(text).then(function() {
        const toast = document.getElementById("toast");
        toast.className = "toast show";
        setTimeout(function(){ toast.className = toast.className.replace("show", ""); }, 3000);
    }, function() {
        alert("복사에 실패했습니다.");
    });
}
