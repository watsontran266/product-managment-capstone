import {el} from './core.js'

const closePopupGioHang = () => {
    el.popupGioHang.classList.add("hidden")
}

const closePopupChiTiet = () => {
    el.popup.classList.add("hidden")
}

// hàm combine các event close popup
export const bindPopupEvents = () => {
    el.overlay.addEventListener("click", closePopupChiTiet)
    el.overlayGioHang.addEventListener("click", closePopupGioHang)
    el.btnClosePopup.addEventListener("click", closePopupChiTiet)
}