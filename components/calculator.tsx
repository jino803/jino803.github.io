"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

type Operation = "+" | "-" | "×" | "÷" | null

export function Calculator() {
  const [display, setDisplay] = useState("0")
  const [previousValue, setPreviousValue] = useState<string | null>(null)
  const [operation, setOperation] = useState<Operation>(null)
  const [waitingForOperand, setWaitingForOperand] = useState(false)

  const inputDigit = (digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit)
      setWaitingForOperand(false)
    } else {
      setDisplay(display === "0" ? digit : display + digit)
    }
  }

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay("0.")
      setWaitingForOperand(false)
      return
    }

    if (!display.includes(".")) {
      setDisplay(display + ".")
    }
  }

  const clear = () => {
    setDisplay("0")
    setPreviousValue(null)
    setOperation(null)
    setWaitingForOperand(false)
  }

  const toggleSign = () => {
    setDisplay(
      display.charAt(0) === "-" ? display.slice(1) : "-" + display
    )
  }

  const inputPercent = () => {
    const value = parseFloat(display)
    setDisplay(String(value / 100))
  }

  const performOperation = (nextOperation: Operation) => {
    const inputValue = parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(display)
    } else if (operation) {
      const previousValueNum = parseFloat(previousValue)
      let result: number

      switch (operation) {
        case "+":
          result = previousValueNum + inputValue
          break
        case "-":
          result = previousValueNum - inputValue
          break
        case "×":
          result = previousValueNum * inputValue
          break
        case "÷":
          result = previousValueNum / inputValue
          break
        default:
          result = inputValue
      }

      setDisplay(String(result))
      setPreviousValue(String(result))
    }

    setWaitingForOperand(true)
    setOperation(nextOperation)
  }

  const calculate = () => {
    if (operation === null || previousValue === null) return

    const inputValue = parseFloat(display)
    const previousValueNum = parseFloat(previousValue)
    let result: number

    switch (operation) {
      case "+":
        result = previousValueNum + inputValue
        break
      case "-":
        result = previousValueNum - inputValue
        break
      case "×":
        result = previousValueNum * inputValue
        break
      case "÷":
        result = previousValueNum / inputValue
        break
      default:
        result = inputValue
    }

    setDisplay(String(result))
    setPreviousValue(null)
    setOperation(null)
    setWaitingForOperand(true)
  }

  const formatDisplay = (value: string) => {
    const num = parseFloat(value)
    if (isNaN(num)) return value
    
    if (value.includes(".") && value.endsWith(".")) {
      return value
    }
    
    if (value.includes(".")) {
      const parts = value.split(".")
      if (parts[1].length > 8) {
        return num.toFixed(8)
      }
      return value
    }
    
    if (Math.abs(num) >= 1e9) {
      return num.toExponential(4)
    }
    
    return num.toLocaleString("en-US", { maximumFractionDigits: 8 })
  }

  return (
    <div className="w-full max-w-xs mx-auto">
      <div className="bg-card rounded-3xl shadow-2xl overflow-hidden border border-border/50">
        {/* Display */}
        <div className="p-6 pb-4">
          <div className="text-right">
            <div className="text-muted-foreground text-sm h-6 mb-1">
              {previousValue !== null && operation && (
                <span>
                  {formatDisplay(previousValue)} {operation}
                </span>
              )}
            </div>
            <div 
              className={cn(
                "font-light tracking-tight transition-all",
                display.length > 9 ? "text-4xl" : "text-5xl"
              )}
            >
              {formatDisplay(display)}
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-4 gap-px bg-border/30 p-3">
          {/* Row 1 */}
          <CalcButton onClick={clear} variant="secondary">
            AC
          </CalcButton>
          <CalcButton onClick={toggleSign} variant="secondary">
            +/−
          </CalcButton>
          <CalcButton onClick={inputPercent} variant="secondary">
            %
          </CalcButton>
          <CalcButton 
            onClick={() => performOperation("÷")} 
            variant="accent"
            active={operation === "÷" && waitingForOperand}
          >
            ÷
          </CalcButton>

          {/* Row 2 */}
          <CalcButton onClick={() => inputDigit("7")}>7</CalcButton>
          <CalcButton onClick={() => inputDigit("8")}>8</CalcButton>
          <CalcButton onClick={() => inputDigit("9")}>9</CalcButton>
          <CalcButton 
            onClick={() => performOperation("×")} 
            variant="accent"
            active={operation === "×" && waitingForOperand}
          >
            ×
          </CalcButton>

          {/* Row 3 */}
          <CalcButton onClick={() => inputDigit("4")}>4</CalcButton>
          <CalcButton onClick={() => inputDigit("5")}>5</CalcButton>
          <CalcButton onClick={() => inputDigit("6")}>6</CalcButton>
          <CalcButton 
            onClick={() => performOperation("-")} 
            variant="accent"
            active={operation === "-" && waitingForOperand}
          >
            −
          </CalcButton>

          {/* Row 4 */}
          <CalcButton onClick={() => inputDigit("1")}>1</CalcButton>
          <CalcButton onClick={() => inputDigit("2")}>2</CalcButton>
          <CalcButton onClick={() => inputDigit("3")}>3</CalcButton>
          <CalcButton 
            onClick={() => performOperation("+")} 
            variant="accent"
            active={operation === "+" && waitingForOperand}
          >
            +
          </CalcButton>

          {/* Row 5 */}
          <CalcButton onClick={() => inputDigit("0")} className="col-span-2">
            0
          </CalcButton>
          <CalcButton onClick={inputDecimal}>.</CalcButton>
          <CalcButton onClick={calculate} variant="accent">
            =
          </CalcButton>
        </div>
      </div>
    </div>
  )
}

interface CalcButtonProps {
  children: React.ReactNode
  onClick: () => void
  variant?: "default" | "secondary" | "accent"
  active?: boolean
  className?: string
}

function CalcButton({ 
  children, 
  onClick, 
  variant = "default", 
  active = false,
  className 
}: CalcButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "h-16 rounded-2xl text-2xl font-medium transition-all duration-150",
        "active:scale-95 active:brightness-90",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        variant === "default" && "bg-muted hover:bg-muted/80 text-foreground",
        variant === "secondary" && "bg-secondary hover:bg-secondary/80 text-muted-foreground",
        variant === "accent" && !active && "bg-accent hover:bg-accent/90 text-accent-foreground",
        variant === "accent" && active && "bg-accent-foreground text-accent",
        className
      )}
    >
      {children}
    </button>
  )
}
