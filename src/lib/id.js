let counter = 0
export const uid = () => `b${Date.now().toString(36)}${(counter++).toString(36)}`
