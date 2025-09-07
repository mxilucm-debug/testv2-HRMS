import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string): string {
  const d = new Date(date)
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

export function formatDateTime(date: Date | string): string {
  const d = new Date(date)
  return d.toLocaleString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

export function formatTime(date: Date | string): string {
  const d = new Date(date)
  return d.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

export function generateId(): string {
  return Math.random().toString(36).substr(2, 9)
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null

  return (...args: Parameters<T>) => {
    if (timeout) {
      clearTimeout(timeout)
    }
    timeout = setTimeout(() => func(...args), wait)
  }
}

export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function validatePhone(phone: string): boolean {
  const phoneRegex = /^\+?[\d\s\-\(\)]+$/
  return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '...'
}

export function capitalizeFirstLetter(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

export function toKebabCase(text: string): string {
  return text
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .toLowerCase()
}

export function toCamelCase(text: string): string {
  return text
    .replace(/-([a-z])/g, (g) => g[1].toUpperCase())
    .replace(/^[A-Z]/, (g) => g.toLowerCase())
}

export function toSnakeCase(text: string): string {
  return text
    .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
    .replace(/[\s-]+/g, '_')
    .toLowerCase()
}

export function calculateAge(birthDate: Date | string): number {
  const birth = new Date(birthDate)
  const today = new Date()
  let age = today.getFullYear() - birth.getFullYear()
  const monthDiff = today.getMonth() - birth.getMonth()
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--
  }
  
  return age
}

export function isDateInPast(date: Date | string): boolean {
  return new Date(date) < new Date()
}

export function isDateInFuture(date: Date | string): boolean {
  return new Date(date) > new Date()
}

export function isDateToday(date: Date | string): boolean {
  const today = new Date()
  const checkDate = new Date(date)
  return (
    today.getFullYear() === checkDate.getFullYear() &&
    today.getMonth() === checkDate.getMonth() &&
    today.getDate() === checkDate.getDate()
  )
}

export function getDaysBetweenDates(startDate: Date | string, endDate: Date | string): number {
  const start = new Date(startDate)
  const end = new Date(endDate)
  const diffTime = Math.abs(end.getTime() - start.getTime())
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
}

export function addDays(date: Date | string, days: number): Date {
  const result = new Date(date)
  result.setDate(result.getDate() + days)
  return result
}

export function subtractDays(date: Date | string, days: number): Date {
  const result = new Date(date)
  result.setDate(result.getDate() - days)
  return result
}

export function getStartOfDay(date: Date | string): Date {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  return d
}

export function getEndOfDay(date: Date | string): Date {
  const d = new Date(date)
  d.setHours(23, 59, 59, 999)
  return d
}

export function getStartOfWeek(date: Date | string): Date {
  const d = new Date(date)
  const day = d.getDay()
  const diff = d.getDate() - day + (day === 0 ? -6 : 1)
  return new Date(d.setDate(diff))
}

export function getEndOfWeek(date: Date | string): Date {
  const d = new Date(date)
  const day = d.getDay()
  const diff = d.getDate() - day + (day === 0 ? 0 : 7)
  return new Date(d.setDate(diff))
}

export function getStartOfMonth(date: Date | string): Date {
  const d = new Date(date)
  return new Date(d.getFullYear(), d.getMonth(), 1)
}

export function getEndOfMonth(date: Date | string): Date {
  const d = new Date(date)
  return new Date(d.getFullYear(), d.getMonth() + 1, 0)
}

export function formatCurrency(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  }).format(amount)
}

export function formatNumber(number: number): string {
  return new Intl.NumberFormat('en-US').format(number)
}

export function formatPercentage(value: number, decimals: number = 1): string {
  return `${(value * 100).toFixed(decimals)}%`
}

export function parseJSONSafely<T>(text: string, defaultValue: T): T {
  try {
    return JSON.parse(text)
  } catch {
    return defaultValue
  }
}

export function isValidJSON(text: string): boolean {
  try {
    JSON.parse(text)
    return true
  } catch {
    return false
  }
}

export function downloadJSON(data: any, filename: string): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export function downloadCSV(data: any[], filename: string): void {
  if (data.length === 0) return
  
  const headers = Object.keys(data[0])
  const csvContent = [
    headers.join(','),
    ...data.map(row => 
      headers.map(header => {
        const value = row[header]
        if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
          return `"${value.replace(/"/g, '""')}"`
        }
        return value
      }).join(',')
    )
  ].join('\n')
  
  const blob = new Blob([csvContent], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export function readFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => resolve(e.target?.result as string)
    reader.onerror = reject
    reader.readAsText(file)
  })
}

export function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => resolve(e.target?.result as string)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

export function readFileAsArrayBuffer(file: File): Promise<ArrayBuffer> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => resolve(e.target?.result as ArrayBuffer)
    reader.onerror = reject
    reader.readAsArrayBuffer(file)
  })
}

export function getFileExtension(filename: string): string {
  return filename.slice((filename.lastIndexOf('.') - 1 >>> 0) + 2)
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

export function isValidFileType(filename: string, allowedTypes: string[]): boolean {
  const extension = getFileExtension(filename).toLowerCase()
  return allowedTypes.includes(extension)
}

export function isValidFileSize(file: File, maxSize: number): boolean {
  return file.size <= maxSize
}

export function createSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

export function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0
    const v = c === 'x' ? r : (r & 0x3 | 0x8)
    return v.toString(16)
  })
}

export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

export function retry<T>(
  fn: () => Promise<T>,
  maxAttempts: number = 3,
  delay: number = 1000
): Promise<T> {
  return new Promise((resolve, reject) => {
    let attempts = 0
    
    const attempt = async (): Promise<void> => {
      try {
        const result = await fn()
        resolve(result)
      } catch (error) {
        attempts++
        if (attempts >= maxAttempts) {
          reject(error)
        } else {
          await sleep(delay)
          attempt()
        }
      }
    }
    
    attempt()
  })
}

export function memoize<T extends (...args: any[]) => any>(
  fn: T,
  keyGenerator?: (...args: Parameters<T>) => string
): T {
  const cache = new Map<string, ReturnType<T>>()
  
  return ((...args: Parameters<T>): ReturnType<T> => {
    const key = keyGenerator ? keyGenerator(...args) : JSON.stringify(args)
    
    if (cache.has(key)) {
      return cache.get(key)!
    }
    
    const result = fn(...args)
    cache.set(key, result)
    return result
  }) as T
}

export function deepClone<T>(obj: T): T {
  if (obj === null || typeof obj !== 'object') {
    return obj
  }
  
  if (obj instanceof Date) {
    return new Date(obj.getTime()) as unknown as T
  }
  
  if (obj instanceof Array) {
    return obj.map(item => deepClone(item)) as unknown as T
  }
  
  if (typeof obj === 'object') {
    const clonedObj = {} as T
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        clonedObj[key] = deepClone(obj[key])
      }
    }
    return clonedObj
  }
  
  return obj
}

export function isEqual(a: any, b: any): boolean {
  if (a === b) return true
  
  if (a == null || b == null) return false
  
  if (typeof a !== typeof b) return false
  
  if (typeof a === 'object') {
    if (Array.isArray(a) !== Array.isArray(b)) return false
    
    if (Array.isArray(a)) {
      if (a.length !== b.length) return false
      for (let i = 0; i < a.length; i++) {
        if (!isEqual(a[i], b[i])) return false
      }
      return true
    }
    
    const keysA = Object.keys(a)
    const keysB = Object.keys(b)
    
    if (keysA.length !== keysB.length) return false
    
    for (const key of keysA) {
      if (!keysB.includes(key)) return false
      if (!isEqual(a[key], b[key])) return false
    }
    
    return true
  }
  
  return false
}

export function pick<T extends object, K extends keyof T>(
  obj: T,
  keys: K[]
): Pick<T, K> {
  const result = {} as Pick<T, K>
  for (const key of keys) {
    if (key in obj) {
      result[key] = obj[key]
    }
  }
  return result
}

export function omit<T extends object, K extends keyof T>(
  obj: T,
  keys: K[]
): Omit<T, K> {
  const result = { ...obj }
  for (const key of keys) {
    delete result[key]
  }
  return result
}

export function pickBy<T extends object>(
  obj: T,
  predicate: (value: T[keyof T], key: keyof T) => boolean
): Partial<T> {
  const result = {} as Partial<T>
  for (const key in obj) {
    if (predicate(obj[key], key)) {
      result[key] = obj[key]
    }
  }
  return result
}

export function omitBy<T extends object>(
  obj: T,
  predicate: (value: T[keyof T], key: keyof T) => boolean
): Partial<T> {
  const result = { ...obj }
  for (const key in result) {
    if (predicate(result[key], key)) {
      delete result[key]
    }
  }
  return result
}

export function groupBy<T extends object, K extends keyof T>(
  array: T[],
  key: K
): Record<string, T[]> {
  return array.reduce((groups, item) => {
    const group = String(item[key])
    if (!groups[group]) {
      groups[group] = []
    }
    groups[group].push(item)
    return groups
  }, {} as Record<string, T[]>)
}

export function keyBy<T extends object, K extends keyof T>(
  array: T[],
  key: K
): Record<string, T> {
  return array.reduce((map, item) => {
    map[String(item[key])] = item
    return map
  }, {} as Record<string, T>)
}

export function sortBy<T>(
  array: T[],
  key: keyof T,
  order: 'asc' | 'desc' = 'asc'
): T[] {
  return [...array].sort((a, b) => {
    const valueA = a[key]
    const valueB = b[key]
    
    if (valueA < valueB) return order === 'asc' ? -1 : 1
    if (valueA > valueB) return order === 'asc' ? 1 : -1
    return 0
  })
}

export function uniqueBy<T>(array: T[], key: keyof T): T[] {
  const seen = new Set()
  return array.filter(item => {
    const value = item[key]
    if (seen.has(value)) {
      return false
    }
    seen.add(value)
    return true
  })
}

export function unique<T>(array: T[]): T[] {
  return [...new Set(array)]
}

export function flatten<T>(array: T[][]): T[] {
  return array.flat()
}

export function chunk<T>(array: T[], size: number): T[][] {
  const chunks: T[][] = []
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size))
  }
  return chunks
}

export function range(start: number, end: number, step: number = 1): number[] {
  const result: number[] = []
  for (let i = start; i < end; i += step) {
    result.push(i)
  }
  return result
}

export function sum(numbers: number[]): number {
  return numbers.reduce((acc, num) => acc + num, 0)
}

export function average(numbers: number[]): number {
  if (numbers.length === 0) return 0
  return sum(numbers) / numbers.length
}

export function min(numbers: number[]): number {
  return Math.min(...numbers)
}

export function max(numbers: number[]): number {
  return Math.max(...numbers)
}

export function median(numbers: number[]): number {
  const sorted = [...numbers].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  if (sorted.length % 2 === 0) {
    return (sorted[mid - 1] + sorted[mid]) / 2
  }
  return sorted[mid]
}

export function mode(numbers: number[]): number[] {
  const frequency: Record<number, number> = {}
  for (const num of numbers) {
    frequency[num] = (frequency[num] || 0) + 1
  }
  
  const maxFreq = Math.max(...Object.values(frequency))
  return Object.keys(frequency)
    .filter(key => frequency[Number(key)] === maxFreq)
    .map(Number)
}

export function standardDeviation(numbers: number[]): number {
  const avg = average(numbers)
  const squaredDiffs = numbers.map(num => Math.pow(num - avg, 2))
  const avgSquaredDiff = average(squaredDiffs)
  return Math.sqrt(avgSquaredDiff)
}

export function variance(numbers: number[]): number {
  const avg = average(numbers)
  const squaredDiffs = numbers.map(num => Math.pow(num - avg, 2))
  return average(squaredDiffs)
}

export function percentile(numbers: number[], p: number): number {
  const sorted = [...numbers].sort((a, b) => a - b)
  const index = (p / 100) * (sorted.length - 1)
  
  if (Number.isInteger(index)) {
    return sorted[index]
  }
  
  const lower = Math.floor(index)
  const upper = Math.ceil(index)
  const weight = index - lower
  
  return sorted[lower] + (sorted[upper] - sorted[lower]) * weight
}

export function interquartileRange(numbers: number[]): number {
  return percentile(numbers, 75) - percentile(numbers, 25)
}

export function outlierBounds(numbers: number[]): { lower: number; upper: number } {
  const q1 = percentile(numbers, 25)
  const q3 = percentile(numbers, 75)
  const iqr = interquartileRange(numbers)
  
  return {
    lower: q1 - 1.5 * iqr,
    upper: q3 + 1.5 * iqr
  }
}

export function removeOutliers(numbers: number[]): number[] {
  const bounds = outlierBounds(numbers)
  return numbers.filter(num => num >= bounds.lower && num <= bounds.upper)
}

export function normalize(numbers: number[]): number[] {
  const minVal = min(numbers)
  const maxVal = max(numbers)
  const range = maxVal - minVal
  
  if (range === 0) return numbers.map(() => 0.5)
  
  return numbers.map(num => (num - minVal) / range)
}

export function zScore(numbers: number[]): number[] {
  const avg = average(numbers)
  const stdDev = standardDeviation(numbers)
  
  if (stdDev === 0) return numbers.map(() => 0)
  
  return numbers.map(num => (num - avg) / stdDev)
}

export function correlation(x: number[], y: number[]): number {
  if (x.length !== y.length || x.length === 0) return 0
  
  const n = x.length
  const sumX = sum(x)
  const sumY = sum(y)
  const sumXY = sum(x.map((xi, i) => xi * y[i]))
  const sumX2 = sum(x.map(xi => xi * xi))
  const sumY2 = sum(y.map(yi => yi * yi))
  
  const numerator = n * sumXY - sumX * sumY
  const denominator = Math.sqrt((n * sumX2 - sumX * sumX) * (n * sumY2 - sumY * sumY))
  
  return denominator === 0 ? 0 : numerator / denominator
}

export function linearRegression(x: number[], y: number[]): { slope: number; intercept: number; r2: number } {
  if (x.length !== y.length || x.length === 0) {
    return { slope: 0, intercept: 0, r2: 0 }
  }
  
  const n = x.length
  const sumX = sum(x)
  const sumY = sum(y)
  const sumXY = sum(x.map((xi, i) => xi * y[i]))
  const sumX2 = sum(x.map(xi => xi * xi))
  const sumY2 = sum(y.map(yi => yi * yi))
  
  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX)
  const intercept = (sumY - slope * sumX) / n
  
  // Calculate R-squared
  const meanY = average(y)
  const totalSumSquares = sum(y.map(yi => Math.pow(yi - meanY, 2)))
  const residualSumSquares = sum(y.map((yi, i) => Math.pow(yi - (slope * x[i] + intercept), 2)))
  const r2 = totalSumSquares === 0 ? 0 : 1 - (residualSumSquares / totalSumSquares)
  
  return { slope, intercept, r2 }
}

export function exponentialSmoothing(data: number[], alpha: number = 0.3): number[] {
  if (data.length === 0) return []
  
  const smoothed: number[] = [data[0]]
  
  for (let i = 1; i < data.length; i++) {
    smoothed[i] = alpha * data[i] + (1 - alpha) * smoothed[i - 1]
  }
  
  return smoothed
}

export function movingAverage(data: number[], windowSize: number): number[] {
  if (data.length === 0 || windowSize <= 0) return []
  
  const result: number[] = []
  
  for (let i = 0; i < data.length; i++) {
    const start = Math.max(0, i - windowSize + 1)
    const end = i + 1
    const window = data.slice(start, end)
    const avg = sum(window) / window.length
    result.push(avg)
  }
  
  return result
}

export function simpleMovingAverage(data: number[], period: number): (number | null)[] {
  if (data.length === 0 || period <= 0) return []
  
  const result: (number | null)[] = []
  
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      result.push(null)
    } else {
      const sum = data.slice(i - period + 1, i + 1).reduce((acc, val) => acc + val, 0)
      result.push(sum / period)
    }
  }
  
  return result
}

export function exponentialMovingAverage(data: number[], period: number): (number | null)[] {
  if (data.length === 0 || period <= 0) return []
  
  const result: (number | null)[] = []
  const multiplier = 2 / (period + 1)
  
  // Initialize with simple moving average
  let sma = 0
  for (let i = 0; i < period; i++) {
    sma += data[i]
  }
  sma /= period
  
  result.push(sma)
  
  for (let i = period; i < data.length; i++) {
    const ema = (data[i] - sma) * multiplier + sma
    result.push(ema)
    sma = ema
  }
  
  return result
}

export function bollingerBands(data: number[], period: number, stdDev: number = 2): {
  upper: (number | null)[]
  middle: (number | null)[]
  lower: (number | null)[]
} {
  if (data.length === 0 || period <= 0) {
    return { upper: [], middle: [], lower: [] }
  }
  
  const middle = simpleMovingAverage(data, period)
  const upper: (number | null)[] = []
  const lower: (number | null)[] = []
  
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      upper.push(null)
      lower.push(null)
    } else {
      const slice = data.slice(i - period + 1, i + 1)
      const mean = middle[i]
      if (mean === null) {
        upper.push(null)
        lower.push(null)
      } else {
        const variance = average(slice.map(val => Math.pow(val - mean, 2)))
        const standardDeviation = Math.sqrt(variance)
        
        upper.push(mean + stdDev * standardDeviation)
        lower.push(mean - stdDev * standardDeviation)
      }
    }
  }
  
  return { upper, middle, lower }
}

export function rsi(data: number[], period: number = 14): (number | null)[] {
  if (data.length <= period) return []
  
  const result: (number | null)[] = []
  let gains = 0
  let losses = 0
  
  // Calculate initial gains and losses
  for (let i = 1; i <= period; i++) {
    const change = data[i] - data[i - 1]
    if (change > 0) {
      gains += change
    } else {
      losses += Math.abs(change)
    }
  }
  
  let avgGain = gains / period
  let avgLoss = losses / period
  let rs = avgGain / avgLoss
  let rsi = 100 - (100 / (1 + rs))
  result.push(rsi)
  
  // Calculate subsequent RSI values
  for (let i = period + 1; i < data.length; i++) {
    const change = data[i] - data[i - 1]
    
    if (change > 0) {
      avgGain = (avgGain * (period - 1) + change) / period
      avgLoss = (avgLoss * (period - 1)) / period
    } else {
      avgGain = (avgGain * (period - 1)) / period
      avgLoss = (avgLoss * (period - 1) + Math.abs(change)) / period
    }
    
    rs = avgGain / avgLoss
    rsi = 100 - (100 / (1 + rs))
    result.push(rsi)
  }
  
  return result
}

export function macd(data: number[], fastPeriod: number = 12, slowPeriod: number = 26, signalPeriod: number = 9): {
  macd: (number | null)[]
  signal: (number | null)[]
  histogram: (number | null)[]
} {
  if (data.length < slowPeriod) {
    return { macd: [], signal: [], histogram: [] }
  }
  
  const fastEMA = exponentialMovingAverage(data, fastPeriod)
  const slowEMA = exponentialMovingAverage(data, slowPeriod)
  
  const macdLine: (number | null)[] = []
  for (let i = 0; i < data.length; i++) {
    if (fastEMA[i] !== null && slowEMA[i] !== null) {
      macdLine.push(fastEMA[i]! - slowEMA[i]!)
    } else {
      macdLine.push(null)
    }
  }
  
  // Remove null values from the beginning
  const validMacd = macdLine.filter(val => val !== null) as number[]
  const signalLine = exponentialMovingAverage(validMacd, signalPeriod)
  
  // Pad signal line to match original length
  const paddedSignal: (number | null)[] = []
  let signalIndex = 0
  for (let i = 0; i < data.length; i++) {
    if (macdLine[i] !== null) {
      paddedSignal.push(signalLine[signalIndex])
      signalIndex++
    } else {
      paddedSignal.push(null)
    }
  }
  
  const histogram: (number | null)[] = []
  for (let i = 0; i < data.length; i++) {
    if (macdLine[i] !== null && paddedSignal[i] !== null) {
      histogram.push(macdLine[i]! - paddedSignal[i]!)
    } else {
      histogram.push(null)
    }
  }
  
  return { macd: macdLine, signal: paddedSignal, histogram }
}

export function stochasticOscillator(
  high: number[],
  low: number[],
  close: number[],
  kPeriod: number = 14,
  dPeriod: number = 3
): {
  k: (number | null)[]
  d: (number | null)[]
} {
  if (high.length !== low.length || high.length !== close.length || high.length < kPeriod) {
    return { k: [], d: [] }
  }
  
  const k: (number | null)[] = []
  const d: (number | null)[] = []
  
  for (let i = 0; i < high.length; i++) {
    if (i < kPeriod - 1) {
      k.push(null)
      d.push(null)
    } else {
      const highestHigh = Math.max(...high.slice(i - kPeriod + 1, i + 1))
      const lowestLow = Math.min(...low.slice(i - kPeriod + 1, i + 1))
      const currentClose = close[i]
      
      const kValue = ((currentClose - lowestLow) / (highestHigh - lowestLow)) * 100
      k.push(kValue)
      
      if (i >= kPeriod + dPeriod - 2) {
        const dValues = k.slice(i - dPeriod + 1, i + 1).filter(val => val !== null) as number[]
        const dValue = average(dValues)
        d.push(dValue)
      } else {
        d.push(null)
      }
    }
  }
  
  return { k, d }
}

export function atr(high: number[], low: number[], close: number[], period: number = 14): (number | null)[] {
  if (high.length !== low.length || high.length !== close.length || high.length < period + 1) {
    return []
  }
  
  const tr: number[] = []
  const atr: (number | null)[] = []
  
  // Calculate True Range for each period
  for (let i = 1; i < high.length; i++) {
    const currentHigh = high[i]
    const currentLow = low[i]
    const previousClose = close[i - 1]
    
    const tr1 = currentHigh - currentLow
    const tr2 = Math.abs(currentHigh - previousClose)
    const tr3 = Math.abs(currentLow - previousClose)
    
    tr.push(Math.max(tr1, tr2, tr3))
  }
  
  // Calculate ATR
  for (let i = 0; i < tr.length; i++) {
    if (i < period - 1) {
      atr.push(null)
    } else {
      const atrValue = average(tr.slice(i - period + 1, i + 1))
      atr.push(atrValue)
    }
  }
  
  return atr
}

export function williamsR(high: number[], low: number[], close: number[], period: number = 14): (number | null)[] {
  if (high.length !== low.length || high.length !== close.length || high.length < period) {
    return []
  }
  
  const result: (number | null)[] = []
  
  for (let i = 0; i < high.length; i++) {
    if (i < period - 1) {
      result.push(null)
    } else {
      const highestHigh = Math.max(...high.slice(i - period + 1, i + 1))
      const lowestLow = Math.min(...low.slice(i - period + 1, i + 1))
      const currentClose = close[i]
      
      const wr = ((highestHigh - currentClose) / (highestHigh - lowestLow)) * -100
      result.push(wr)
    }
  }
  
  return result
}

export function cci(high: number[], low: number[], close: number[], period: number = 20): (number | null)[] {
  if (high.length !== low.length || high.length !== close.length || high.length < period) {
    return []
  }
  
  const result: (number | null)[] = []
  const typicalPrice: number[] = []
  
  // Calculate Typical Price
  for (let i = 0; i < high.length; i++) {
    typicalPrice.push((high[i] + low[i] + close[i]) / 3)
  }
  
  // Calculate CCI
  for (let i = 0; i < typicalPrice.length; i++) {
    if (i < period - 1) {
      result.push(null)
    } else {
      const slice = typicalPrice.slice(i - period + 1, i + 1)
      const tp = average(slice)
      const meanDeviation = average(slice.map(tpi => Math.abs(tpi - tp)))
      
      const cci = (typicalPrice[i] - tp) / (0.015 * meanDeviation)
      result.push(cci)
    }
  }
  
  return result
}

export function adx(high: number[], low: number[], close: number[], period: number = 14): (number | null)[] {
  if (high.length !== low.length || high.length !== close.length || high.length < period * 2) {
    return []
  }
  
  const result: (number | null)[] = []
  
  // Calculate True Range
  const tr: number[] = []
  for (let i = 1; i < high.length; i++) {
    const tr1 = high[i] - low[i]
    const tr2 = Math.abs(high[i] - close[i - 1])
    const tr3 = Math.abs(low[i] - close[i - 1])
    tr.push(Math.max(tr1, tr2, tr3))
  }
  
  // Calculate Directional Movement
  const plusDM: number[] = []
  const minusDM: number[] = []
  
  for (let i = 1; i < high.length; i++) {
    const upMove = high[i] - high[i - 1]
    const downMove = low[i - 1] - low[i]
    
    if (upMove > downMove && upMove > 0) {
      plusDM.push(upMove)
    } else {
      plusDM.push(0)
    }
    
    if (downMove > upMove && downMove > 0) {
      minusDM.push(downMove)
    } else {
      minusDM.push(0)
    }
  }
  
  // Calculate Smoothed Directional Movement
  const smoothedPlusDM = exponentialMovingAverage(plusDM, period).filter(val => val !== null) as number[]
  const smoothedMinusDM = exponentialMovingAverage(minusDM, period).filter(val => val !== null) as number[]
  const smoothedTR = exponentialMovingAverage(tr, period).filter(val => val !== null) as number[]
  
  // Calculate Directional Indicators
  const plusDI: number[] = []
  const minusDI: number[] = []
  
  for (let i = 0; i < smoothedTR.length; i++) {
    if (smoothedTR[i] !== 0) {
      plusDI.push((smoothedPlusDM[i] / smoothedTR[i]) * 100)
      minusDI.push((smoothedMinusDM[i] / smoothedTR[i]) * 100)
    } else {
      plusDI.push(0)
      minusDI.push(0)
    }
  }
  
  // Calculate DX
  const dx: number[] = []
  for (let i = 0; i < plusDI.length; i++) {
    const diDiff = Math.abs(plusDI[i] - minusDI[i])
    const diSum = plusDI[i] + minusDI[i]
    
    if (diSum !== 0) {
      dx.push((diDiff / diSum) * 100)
    } else {
      dx.push(0)
    }
  }
  
  // Calculate ADX
  for (let i = 0; i < dx.length; i++) {
    if (i < period - 1) {
      result.push(null)
    } else {
      const adx = exponentialMovingAverage(dx.slice(i - period + 1, i + 1), period)[0]
      result.push(adx)
    }
  }
  
  return result
}

export function fibonacciRetracement(high: number, low: number): number[] {
  const diff = high - low
  const levels = [
    0, // 0%
    0.236, // 23.6%
    0.382, // 38.2%
    0.5, // 50%
    0.618, // 61.8%
    0.786, // 78.6%
    1, // 100%
  ]
  
  return levels.map(level => low + (diff * level))
}

export function fibonacciExtension(high: number, low: number): number[] {
  const diff = high - low
  const levels = [
    1.272, // 127.2%
    1.618, // 161.8%
    2.0, // 200%
    2.618, // 261.8%
    3.0, // 300%
    3.618, // 361.8%
  ]
  
  return levels.map(level => high + (diff * level))
}

export function pivotPoints(high: number[], low: number[], close: number[]): {
  pivot: (number | null)[]
  support1: (number | null)[]
  resistance1: (number | null)[]
  support2: (number | null)[]
  resistance2: (number | null)[]
} {
  if (high.length !== low.length || high.length !== close.length || high.length === 0) {
    return { pivot: [], support1: [], resistance1: [], support2: [], resistance2: [] }
  }
  
  const pivot: (number | null)[] = []
  const support1: (number | null)[] = []
  const resistance1: (number | null)[] = []
  const support2: (number | null)[] = []
  const resistance2: (number | null)[] = []
  
  for (let i = 0; i < high.length; i++) {
    if (i === 0) {
      pivot.push(null)
      support1.push(null)
      resistance1.push(null)
      support2.push(null)
      resistance2.push(null)
    } else {
      const p = (high[i - 1] + low[i - 1] + close[i - 1]) / 3
      const r1 = (2 * p) - low[i - 1]
      const s1 = (2 * p) - high[i - 1]
      const r2 = p + (high[i - 1] - low[i - 1])
      const s2 = p - (high[i - 1] - low[i - 1])
      
      pivot.push(p)
      resistance1.push(r1)
      support1.push(s1)
      resistance2.push(r2)
      support2.push(s2)
    }
  }
  
  return { pivot, support1, resistance1, support2, resistance2 }
}

export function gannSquare(high: number[], low: number[]): number[] {
  if (high.length !== low.length || high.length === 0) {
    return []
  }
  
  const range = high[high.length - 1] - low[0]
  const squareRoot = Math.sqrt(range)
  const step = squareRoot
  
  const levels: number[] = []
  let current = low[0]
  
  while (current <= high[high.length - 1]) {
    levels.push(current)
    current += step
  }
  
  return levels
}

export function elliottWave(high: number[], low: number[]): {
  impulse: (number | null)[]
  correction: (number | null)[]
} {
  if (high.length !== low.length || high.length < 5) {
    return { impulse: [], correction: [] }
  }
  
  const impulse: (number | null)[] = []
  const correction: (number | null)[] = []
  
  // Simple Elliott Wave detection (simplified version)
  // This is a basic implementation and may not capture all Elliott Wave patterns
  
  for (let i = 0; i < high.length; i++) {
    if (i < 4) {
      impulse.push(null)
      correction.push(null)
    } else {
      // Check for impulse wave (5-wave pattern)
      const isImpulse = 
        high[i] > high[i - 1] &&
        high[i - 1] > high[i - 2] &&
        high[i - 2] > high[i - 3] &&
        high[i - 3] > high[i - 4] &&
        low[i] > low[i - 1] &&
        low[i - 1] > low[i - 2] &&
        low[i - 2] > low[i - 3] &&
        low[i - 3] > low[i - 4]
      
      // Check for correction wave (3-wave pattern)
      const isCorrection = 
        (high[i] < high[i - 1] && high[i - 1] > high[i - 2]) ||
        (low[i] > low[i - 1] && low[i - 1] < low[i - 2])
      
      impulse.push(isImpulse ? 1 : 0)
      correction.push(isCorrection ? 1 : 0)
    }
  }
  
  return { impulse, correction }
}

export function candlestickPattern(high: number[], low: number[], open: number[], close: number[]): {
  pattern: string[]
  strength: number[]
} {
  if (high.length !== low.length || high.length !== open.length || high.length !== close.length || high.length < 2) {
    return { pattern: [], strength: [] }
  }
  
  const patterns: string[] = []
  const strength: number[] = []
  
  for (let i = 1; i < high.length; i++) {
    const body = Math.abs(close[i] - open[i])
    const upperShadow = high[i] - Math.max(open[i], close[i])
    const lowerShadow = Math.min(open[i], close[i]) - low[i]
    const totalRange = high[i] - low[i]
    
    if (totalRange === 0) {
      patterns.push('doji')
      strength.push(0.5)
      continue
    }
    
    const bodyRatio = body / totalRange
    
    // Bullish patterns
    if (close[i] > open[i]) {
      if (bodyRatio > 0.6 && upperShadow < 0.1 * totalRange && lowerShadow < 0.1 * totalRange) {
        patterns.push('marubozu_bullish')
        strength.push(0.9)
      } else if (bodyRatio > 0.5 && lowerShadow > 2 * body && upperShadow < 0.2 * body) {
        patterns.push('hammer')
        strength.push(0.7)
      } else if (bodyRatio > 0.5 && lowerShadow > 2 * body && upperShadow < 0.2 * body && i > 1 && close[i-1] < open[i-1]) {
        patterns.push('hanging_man')
        strength.push(0.6)
      } else if (bodyRatio > 0.5 && upperShadow > 2 * body && lowerShadow < 0.2 * body) {
        patterns.push('shooting_star')
        strength.push(0.6)
      } else if (bodyRatio > 0.4 && close[i] > close[i-1] && open[i] > close[i-1]) {
        patterns.push('engulfing_bullish')
        strength.push(0.8)
      } else {
        patterns.push('bullish')
        strength.push(bodyRatio)
      }
    }
    // Bearish patterns
    else {
      if (bodyRatio > 0.6 && upperShadow < 0.1 * totalRange && lowerShadow < 0.1 * totalRange) {
        patterns.push('marubozu_bearish')
        strength.push(0.9)
      } else if (bodyRatio > 0.5 && upperShadow > 2 * body && lowerShadow < 0.2 * body) {
        patterns.push('shooting_star')
        strength.push(0.7)
      } else if (bodyRatio > 0.5 && upperShadow > 2 * body && lowerShadow < 0.2 * body && i > 1 && close[i-1] > open[i-1]) {
        patterns.push('inverted_hammer')
        strength.push(0.6)
      } else if (bodyRatio > 0.5 && lowerShadow > 2 * body && upperShadow < 0.2 * body) {
        patterns.push('hammer')
        strength.push(0.6)
      } else if (bodyRatio > 0.4 && close[i] < close[i-1] && open[i] < close[i-1]) {
        patterns.push('engulfing_bearish')
        strength.push(0.8)
      } else {
        patterns.push('bearish')
        strength.push(bodyRatio)
      }
    }
  }
  
  return { pattern: patterns, strength }
}
