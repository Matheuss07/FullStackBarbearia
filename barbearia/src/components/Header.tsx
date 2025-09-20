import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function Header() {
  return (
    <Card className="p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold">BarberApp</h1>
      <Button>Entrar</Button>
    </Card>
  )
}