import type { KipTextOptions } from './types'
import {
  DIGIT_TEXTS,
  TEN_TEXTS,
  THOUSAND,
  MEUN,
  SEAN,
  MILLION,
  BILLION,
  TRILLION,
} from './constants'

const defaultOptions: Required<KipTextOptions> = {
  includeUnit: true,
  negativePrefix: '- ',
  decimalUnit: 'ອັດ',
  integerUnit: 'ກີບ',
  useMeun: false,
}

function textDigitGroup(n: number): string {
  let result = ''
  let hasPrevious = false

  if (Math.floor(n / 100) !== 0) {
    result += DIGIT_TEXTS[Math.floor(n / 100)] + 'ຮ້ອຍ'
    hasPrevious = true
  }
  n %= 100

  if (Math.floor(n / 10) !== 0) {
    result += TEN_TEXTS[Math.floor(n / 10)]
    hasPrevious = true
  }
  n %= 10

  if (n !== 0 || !hasPrevious) {
    if (n === 1 && hasPrevious) {
      result += 'ເອັດ'
    } else {
      result += DIGIT_TEXTS[n]
    }
  }

  return result
}

export function numberToKipText(n: number, options?: KipTextOptions): string {
  const opts = { ...defaultOptions, ...options }

  if (n === 0) return 'ສູນ'

  const sign = n < 0 ? opts.negativePrefix : ''
  const abs = Math.abs(n)

  const [intStr, decStr] = abs.toFixed(2).split('.')
  let intPart = parseInt(intStr, 10)

  let result = sign

  if (intPart >= TRILLION) {
    result += textDigitGroup(Math.floor(intPart / TRILLION)) + 'ພັນຕື້'
    intPart %= TRILLION
  }

  if (intPart >= BILLION) {
    result += textDigitGroup(Math.floor(intPart / BILLION)) + 'ຕື້'
    intPart %= BILLION
  }

  if (intPart >= MILLION) {
    result += textDigitGroup(Math.floor(intPart / MILLION)) + 'ລ້ານ'
    intPart %= MILLION
  }

  if (intPart >= SEAN) {
    result += textDigitGroup(Math.floor(intPart / SEAN)) + 'ແສນ'
    intPart %= SEAN
  }

  if (opts.useMeun && intPart >= MEUN) {
    result += textDigitGroup(Math.floor(intPart / MEUN)) + 'ໝື່ນ'
    intPart %= MEUN
  }

  if (intPart >= THOUSAND) {
    result += textDigitGroup(Math.floor(intPart / THOUSAND)) + 'ພັນ'
    intPart %= THOUSAND
  }

  if (intPart >= 1) {
    result += textDigitGroup(intPart)
  }

  if (!opts.includeUnit) return result

  if (decStr && decStr !== '00') {
    const tens = parseInt(decStr[0], 10)
    const zeroPrefix = tens === 0 ? 'ສູນ' : ''
    result += 'ກີບຈ້ຳ' + zeroPrefix + textDigitGroup(parseInt(decStr, 10)) + opts.decimalUnit
  } else {
    result += 'ກີບຖ້ວນ'
  }

  return result
}
