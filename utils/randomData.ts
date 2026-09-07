export function generateRandomDigits(): string {
    const length = Math.floor(Math.random() * 3) + 2
    let request = ''

    for (let i = 0; i < length; i++) {
        request += Math.floor(Math.random() * 10)
    }

    return request
}
