export const DelBackSlahN = (data) => {
  return data.split('\n\n')
}

export const formatDate = (data) => {
  const date = data ? new Date(data) : new Date();
  let month = (date.getMonth() + 1);
  console.log(month, 'month')
  return [date.getFullYear(), month < 10 ? `0${month}` : month, date.getDate()].join('-');

}

export const cutString = (data, len) => {
  let str = data.toString();
  if (str.length > len) {
    str = str.substring(0, len);
  }
  return parseInt(str);
}