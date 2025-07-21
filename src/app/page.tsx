'use client'

// 导入React的各种Hooks
import { useState, useEffect, useContext, useReducer, useMemo, createContext } from 'react'

// 创建主题上下文，用于在组件树中共享主题状态
const ThemeContext = createContext({ theme: 'light', toggleTheme: () => {} })

// 定义计数器状态接口
interface CounterState {
  count: number
}

// 定义计数器动作接口
interface CounterAction {
  type: 'increment' | 'decrement' | 'reset'
}

/**
 * 计数器reducer函数，用于处理状态更新逻辑
 * @param state 当前状态
 * @param action 触发的动作
 * @returns 新的状态
 */
function counterReducer(state: CounterState, action: CounterAction): CounterState {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 }
    case 'decrement':
      return { count: state.count - 1 }
    case 'reset':
      return { count: 0 }
    default:
      return state
  }
}

/**
 * useState Hook演示组件
 * 展示如何使用useState管理简单状态：
 * 1. 计数器状态
 * 2. 表单输入状态
 */
function UseStateDemo() {
  const [count, setCount] = useState(0) // 初始化计数器状态为0
  const [name, setName] = useState('') // 初始化名称状态为空字符串

  return (
    <div className="p-6 border rounded-lg bg-blue-50">
      <h2 className="text-xl font-bold mb-4 text-blue-800">useState 演示</h2>
      <div className="space-y-4">
        <div>
          <p className="text-gray-700">计数器: {count}</p>
          <div className="space-x-2 mt-2">
            <button 
              onClick={() => setCount(count + 1)}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              增加
            </button>
            <button 
              onClick={() => setCount(count - 1)}
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
            >
              减少
            </button>
            <button 
              onClick={() => setCount(0)}
              className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
            >
              重置
            </button>
          </div>
        </div>
        <div>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="输入你的名字"
            className="px-3 py-2 border rounded w-full"
          />
          <p className="mt-2 text-gray-700">你好, {name || '陌生人'}!</p>
        </div>
      </div>
    </div>
  )
}

/**
 * useEffect Hook演示组件
 * 展示useEffect的两个主要用例：
 * 1. 处理副作用（这里是定时器）
 * 2. 响应状态变化（更新文档标题）
 * 3. 清理副作用（组件卸载时清理）
 */
function UseEffectDemo() {
  const [seconds, setSeconds] = useState(0) // 秒数计时器状态
  const [isRunning, setIsRunning] = useState(false) // 控制计时器是否运行

  // 第一个useEffect：处理定时器逻辑
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null
    
    if (isRunning) {
      // 当isRunning为true时，启动定时器
      interval = setInterval(() => {
        setSeconds(seconds => seconds + 1)
      }, 1000)
    }

    // 清理函数：组件卸载或依赖变化时执行
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isRunning]) // 仅当isRunning状态变化时重新执行

  // 第二个useEffect：更新文档标题
  useEffect(() => {
    document.title = `定时器: ${seconds}秒`
    
    // 清理函数：恢复原始标题
    return () => {
      document.title = 'React Hooks 演示'
    }
  }, [seconds]) // 仅当seconds状态变化时重新执行

  return (
    <div className="p-6 border rounded-lg bg-green-50">
      <h2 className="text-xl font-bold mb-4 text-green-800">useEffect 演示</h2>
      <div className="space-y-4">
        <p className="text-gray-700">定时器: {seconds} 秒</p>
        <div className="space-x-2">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className={`px-4 py-2 text-white rounded ${
              isRunning ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'
            }`}
          >
            {isRunning ? '暂停' : '开始'}
          </button>
          <button
            onClick={() => {
              setSeconds(0)
              setIsRunning(false)
              document.title = 'React Hooks 演示'
            }}
            className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
          >
            重置
          </button>
        </div>
      </div>
    </div>
  )
}

/**
 * useContext Hook演示组件
 * 展示如何使用useContext访问上下文中的数据：
 * 1. 从ThemeContext中获取主题状态
 * 2. 使用主题状态控制组件样式
 * 3. 调用上下文中的函数切换主题
 */
function UseContextDemo() {
  // 使用useContext获取主题上下文中的值
  const { theme, toggleTheme } = useContext(ThemeContext)
  
  return (
    <div className={`p-6 border rounded-lg ${theme === 'light' ? 'bg-yellow-50' : 'bg-gray-800 text-white'}`}>
      <h2 className={`text-xl font-bold mb-4 ${theme === 'light' ? 'text-yellow-800' : 'text-yellow-400'}`}>
        useContext 演示
      </h2>
      <div className="space-y-4">
        <p>当前主题: {theme === 'light' ? '浅色' : '深色'}</p>
        <button
          onClick={toggleTheme}
          className={`px-4 py-2 rounded ${
            theme === 'light' 
              ? 'bg-gray-800 text-white hover:bg-gray-700' 
              : 'bg-yellow-400 text-gray-800 hover:bg-yellow-300'
          }`}
        >
          切换主题
        </button>
      </div>
    </div>
  )
}

/**
 * useReducer Hook演示组件
 * 展示如何使用useReducer管理复杂状态：
 * 1. 使用reducer函数处理状态更新逻辑
 * 2. 通过dispatch发送动作来更新状态
 */
function UseReducerDemo() {
  // 使用useReducer初始化状态和dispatch函数
  const [state, dispatch] = useReducer(counterReducer, { count: 0 })

  return (
    <div className="p-6 border rounded-lg bg-purple-50">
      <h2 className="text-xl font-bold mb-4 text-purple-800">useReducer 演示</h2>
      <div className="space-y-4">
        <p className="text-gray-700">计数器 (使用 Reducer): {state.count}</p>
        <div className="space-x-2">
          <button
            onClick={() => dispatch({ type: 'increment' })}
            className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600"
          >
            增加
          </button>
          <button
            onClick={() => dispatch({ type: 'decrement' })}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            减少
          </button>
          <button
            onClick={() => dispatch({ type: 'reset' })}
            className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
          >
            重置
          </button>
        </div>
      </div>
    </div>
  )
}

/**
 * useMemo Hook演示组件
 * 展示如何使用useMemo优化性能：
 * 1. 缓存计算结果，避免不必要的重复计算
 * 2. 仅在依赖项变化时重新计算
 */
function UseMemoDemo() {
  const [count, setCount] = useState(0)
  const [multiplier, setMultiplier] = useState(2)

  // 使用useMemo缓存计算结果，仅在count或multiplier变化时重新计算
  const expensiveValue = useMemo(() => {
    console.log('计算昂贵的值...')
    return count * multiplier * 1000
  }, [count, multiplier])

  return (
    <div className="p-6 border rounded-lg bg-orange-50">
      <h2 className="text-xl font-bold mb-4 text-orange-800">useMemo 演示</h2>
      <div className="space-y-4">
        <div>
          <p className="text-gray-700">基础值: {count}</p>
          <p className="text-gray-700">乘数: {multiplier}</p>
          <p className="text-gray-700">计算结果 (useMemo): {expensiveValue}</p>
        </div>
        <div className="space-x-2">
          <button
            onClick={() => setCount(count + 1)}
            className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
          >
            增加计数
          </button>
          <button
            onClick={() => setMultiplier(multiplier + 1)}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            增加乘数
          </button>
          <button
            onClick={() => {
              setCount(0)
              setMultiplier(2)
            }}
            className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
          >
            重置全部
          </button>
        </div>
      </div>
    </div>
  )
}

/**
 * 主题提供者组件
 * 为应用提供主题上下文：
 * 1. 管理主题状态
 * 2. 提供切换主题的方法
 * 3. 将状态和方法通过Context提供给子组件
 */
function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState('light')
  
  // 切换主题的函数
  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light')
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

/**
 * 主页组件
 * 组织和展示所有Hook演示组件
 */
export default function Home() {
  return (
    <ThemeProvider>
      <div className="min-h-screen p-8 bg-gray-100">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
            React Hooks 演示
          </h1>
          <div className="grid gap-6 md:grid-cols-2">
            <UseStateDemo />
            <UseEffectDemo />
            <UseContextDemo />
            <UseReducerDemo />
            <div className="md:col-span-2">
              <UseMemoDemo />
            </div>
          </div>
        </div>
      </div>
    </ThemeProvider>
  )
}