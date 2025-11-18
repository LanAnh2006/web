document.querySelector('.menu-btn').addEventListener('click', () => {
  alert('Menu clicked!');
});

document.querySelectorAll(".option").forEach((opt) => {
  opt.addEventListener("mouseenter", () => {
    opt.style.backgroundColor = "#f5b800";
    opt.style.color = "#fff";
  });
  opt.addEventListener("mouseleave", () => {
    opt.style.backgroundColor = "transparent";
    opt.style.color = "#2f3241";
  });
});

document.addEventListener('DOMContentLoaded', () => {
    const optionBoxes = document.querySelectorAll('.option'); 
    optionBoxes.forEach(box => {
        box.addEventListener('click', () => {
            optionBoxes.forEach(innerBox => {
                innerBox.classList.remove('active');
            });
            box.classList.add('active');
        });
    });

    const listContainer = document.querySelector('.restaurant-list');
    const leftArrow = document.querySelector('.left-arrow');
    const rightArrow = document.querySelector('.right-arrow');
    if (listContainer && leftArrow && rightArrow) {
        const scrollAmount = 300; 
        rightArrow.addEventListener('click', () => {
            listContainer.scrollBy({
                left: scrollAmount,
                behavior: 'smooth' 
            });
        });
        leftArrow.addEventListener('click', () => {
            listContainer.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth' 
            });
        });
    }
});

const addressForm = document.getElementById('address-form');
if (addressForm) {
    addressForm.addEventListener('submit', (event) => {
        event.preventDefault(); 
        const addressInput = document.getElementById('delivery-address');
        const address = addressInput.value;
        console.log('Địa chỉ đã nhập:', address);
        if (address) {
            alert('Đang tìm nhà hàng tại: ' + address);
        } else {
            alert('Vui lòng nhập địa chỉ của bạn!');
        }
    });
}

const specList = document.querySelector('.speciality-list');
const specLeftArrow = document.querySelector('.spec-left-arrow');
const specRightArrow = document.querySelector('.spec-right-arrow');
if (specList && specLeftArrow && specRightArrow) {
    const scrollAmount = 140 * 3;
    specRightArrow.addEventListener('click', () => {
        specList.scrollBy({
            left: scrollAmount,
            behavior: 'smooth' 
        });
    });

    specLeftArrow.addEventListener('click', () => {
        specList.scrollBy({
            left: -scrollAmount,
            behavior: 'smooth' 
        });
    });
}

document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".number");
  counters.forEach(counter => {
    const target = +counter.textContent;
    counter.textContent = "0";
    let count = 0;
    const step = Math.ceil(target / 40);
    const interval = setInterval(() => {
      count += step;
      if (count >= target) {
        count = target;
        clearInterval(interval);
      }
      counter.textContent = count;
    }, 40);
  });
});
