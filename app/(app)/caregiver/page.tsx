"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { mockPatient, mockExpenses, mockVitals } from "@/lib/mock-data"
import { DollarSign, Plane, Heart, Share2 } from "lucide-react"

const categoryColors = {
  treatment: "bg-chart-1",
  accommodation: "bg-chart-2",
  food: "bg-chart-3",
  transport: "bg-chart-4",
  other: "bg-chart-5",
}

export default function CaregiverPage() {
  const totalSpent = mockExpenses.reduce((acc, exp) => acc + exp.amount, 0)
  const budget = 50000
  const visaDaysLeft = 18

  // Group expenses by category
  const expensesByCategory = mockExpenses.reduce(
    (acc, exp) => {
      acc[exp.category] = (acc[exp.category] || 0) + exp.amount
      return acc
    },
    {} as Record<string, number>,
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Caregiver Dashboard</h1>
          <p className="text-muted-foreground">Monitor {mockPatient.name}&apos;s treatment journey and expenses</p>
        </div>
        <Button variant="outline" className="gap-2 bg-transparent">
          <Share2 className="h-4 w-4" />
          Share Access
        </Button>
      </div>

      {/* Alerts */}
      <div className="grid gap-4 sm:grid-cols-2">
        {visaDaysLeft <= 21 && (
          <Card className="border-warning bg-warning/5">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-warning/10">
                <Plane className="h-6 w-6 text-warning" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-foreground">Visa Expiry Alert</h4>
                <p className="text-sm text-muted-foreground">Medical visa expires in {visaDaysLeft} days</p>
              </div>
              <Button variant="outline" size="sm">
                Extend
              </Button>
            </CardContent>
          </Card>
        )}

        {mockVitals[0]?.temperature >= 38 && (
          <Card className="border-destructive bg-destructive/5">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-destructive/10">
                <Heart className="h-6 w-6 text-destructive" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-foreground">Health Alert</h4>
                <p className="text-sm text-muted-foreground">Elevated temperature detected today</p>
              </div>
              <Button variant="destructive" size="sm">
                View
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Budget Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-primary" />
            Expense Tracker
          </CardTitle>
          <CardDescription>Total budget: ${budget.toLocaleString()} USD</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Spent</span>
              <span className="font-medium text-foreground">
                ${totalSpent.toLocaleString()} / ${budget.toLocaleString()}
              </span>
            </div>
            <Progress value={(totalSpent / budget) * 100} className="h-3" />
            <p className="text-sm text-muted-foreground">${(budget - totalSpent).toLocaleString()} remaining</p>
          </div>

          {/* Category Breakdown */}
          <div className="space-y-3">
            <h4 className="font-medium text-foreground">By Category</h4>
            {Object.entries(expensesByCategory).map(([category, amount]) => (
              <div key={category} className="flex items-center gap-3">
                <div className={`h-3 w-3 rounded-full ${categoryColors[category as keyof typeof categoryColors]}`} />
                <span className="flex-1 capitalize text-foreground">{category}</span>
                <span className="font-medium text-foreground">${amount.toLocaleString()}</span>
                <span className="text-sm text-muted-foreground w-12 text-right">
                  {Math.round((amount / totalSpent) * 100)}%
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Expenses */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Expenses</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockExpenses.map((expense) => (
              <div key={expense.id} className="flex items-center gap-4 rounded-lg border p-3">
                <div
                  className={`h-10 w-10 rounded-lg ${categoryColors[expense.category]} flex items-center justify-center text-white`}
                >
                  <DollarSign className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-foreground truncate">{expense.description}</h4>
                  <p className="text-sm text-muted-foreground">
                    {new Date(expense.date).toLocaleDateString()} • {expense.category}
                  </p>
                </div>
                <span className="font-semibold text-foreground">${expense.amount.toLocaleString()}</span>
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full mt-4 bg-transparent">
            View All Expenses
          </Button>
        </CardContent>
      </Card>

      {/* Patient Status Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Patient Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg bg-muted p-4 text-center">
              <p className="text-sm text-muted-foreground">Treatment Phase</p>
              <p className="text-lg font-bold text-foreground capitalize">
                {mockPatient.currentPhase.replace("-", " ")}
              </p>
            </div>
            <div className="rounded-lg bg-muted p-4 text-center">
              <p className="text-sm text-muted-foreground">Track</p>
              <p className="text-lg font-bold text-foreground capitalize">{mockPatient.treatmentTrack}</p>
            </div>
            <div className="rounded-lg bg-muted p-4 text-center">
              <p className="text-sm text-muted-foreground">Days in Treatment</p>
              <p className="text-lg font-bold text-foreground">12</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
