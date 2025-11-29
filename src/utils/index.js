import Swal from "sweetalert2";

export const DelBackSlahN = (data) => {
  return data.split('\n\n')
}

export const formatDate = (data) => {
  const date = data ? new Date(data) : new Date();
  let month = (date.getMonth() + 1);
  console.log(month, 'month')
  return [date.getFullYear(), month < 10 ? `0${month}` : month, date.getDate()].join('-');

}
export const removeDuplicatesFromArray = (arr)=> {
  const counts = {};
  for (const num of arr) {
      counts[num] = (counts[num] || 0) + 1;
  }
  return arr.filter(num => counts[num]-- > 0);
}
export const  copyToClipboard = (text)=> {
  navigator.clipboard.writeText(text)
      .then(() => {
          console.log('Text copied to clipboard successfully.');
          const Toast = Swal.mixin({
            toast: true,
            position: "top-end",
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
            didOpen: (toast) => {
              toast.onmouseenter = Swal.stopTimer;
              toast.onmouseleave = Swal.resumeTimer;
            }
          });
          Toast.fire({
            icon: "success",
            title: 'Text copied to clipboard successfully.'
          });
      })
      .catch(err => {
          console.error('Failed to copy text to clipboard:', err);
      });
}

export const cutString = (data, len) => {
  let str = data.toString();
  if (str.length > len) {
    str = str.substring(0, len);
  }
  return parseInt(str);
}

export const debounce = (func, delay) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      func(...args);
    }, delay);
  };
};