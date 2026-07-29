/**
 * localStorage 工具类
 * 封装 JSON 序列化和反序列化，提供更友好的 API
 */

// 保存数据（自动序列化）
export const setStorage = (key, value) => {
  try {
    const data = JSON.stringify(value)
    localStorage.setItem(key, data)
  } catch (error) {
    console.error(`保存数据失败: ${key}`, error)
  }
}

// 获取数据（自动反序列化）
export const getStorage = (key, defaultValue = null) => {
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : defaultValue
  } catch (error) {
    console.error(`获取数据失败: ${key}`, error)
    return defaultValue
  }
}

// 删除指定 key
export const removeStorage = (key) => {
  try {
    localStorage.removeItem(key)
  } catch (error) {
    console.error(`删除数据失败: ${key}`, error)
  }
}

// 清空所有数据
export const clearStorage = () => {
  try {
    localStorage.clear()
  } catch (error) {
    console.error('清空数据失败', error)
  }
}