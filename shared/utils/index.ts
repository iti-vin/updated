export function numberToWords(num: number) {
  if (num === 0) return "zero";

  const ones = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
  const teens = [
    "ten",
    "eleven",
    "twelve",
    "thirteen",
    "fourteen",
    "fifteen",
    "sixteen",
    "seventeen",
    "eighteen",
    "nineteen",
  ];
  const tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  const thousands = ["", "thousand", "million", "billion", "trillion"];

  function convertHundreds(n: number) {
    let result = "";

    if (n >= 100) {
      result += ones[Math.floor(n / 100)] + " hundred";
      n %= 100;
      if (n > 0) result += " ";
    }

    if (n >= 20) {
      result += tens[Math.floor(n / 10)];
      n %= 10;
      if (n > 0) result += "-" + ones[n];
    } else if (n >= 10) {
      result += teens[n - 10];
    } else if (n > 0) {
      result += ones[n];
    }

    return result;
  }

  const numStr = num.toString();
  const parts = numStr.split(".");
  const wholePart = parseInt(parts[0]);
  const decimalPart = parts[1];

  let result = "";

  if (wholePart < 0 || (wholePart === 0 && num < 0)) {
    result += "negative ";
    const absWhole = Math.abs(wholePart);
    if (absWhole === 0) {
      result += "zero";
    } else {
      result += convertWholeNumber(absWhole);
    }
  } else if (wholePart === 0) {
    result += "zero";
  } else {
    result += convertWholeNumber(wholePart);
  }

  if (decimalPart) {
    result += " and";
    const decimalNum = parseInt(decimalPart);
    if (decimalNum === 0) {
      result += " zero centavo";
    } else {
      result += " " + convertWholeNumber(decimalNum) + " centavo";
    }
  }

  function convertWholeNumber(n: number) {
    if (n === 0) return "zero";

    let result = "";
    let thousandIndex = 0;

    while (n > 0) {
      const chunk = n % 1000;
      if (chunk > 0) {
        const chunkWords = convertHundreds(chunk);
        if (thousandIndex > 0) {
          result = chunkWords + " " + thousands[thousandIndex] + (result ? " " + result : "");
        } else {
          result = chunkWords;
        }
      }
      n = Math.floor(n / 1000);
      thousandIndex++;
    }

    return result;
  }

  return result;
}
