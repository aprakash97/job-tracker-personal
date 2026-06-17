import React, { useState } from 'react'
import { Card, CardContent, CardHeader } from '../../../@/components/ui/card'
import { Button } from '../../../@/components/ui/button'
import Login from '../../components/Login/Login'
import Signup from '../../components/Signup/Signup'

const Authentication = () => {
  const [onComponent, setOnComponent] = useState<React.ReactNode>(<Login />)
  const onRenderComponent = (id: number) => {
    if (id === 1) {
      setOnComponent(<Login />)
    } else {
      setOnComponent(<Signup />)
    }
  }
  return (
    <Card className="mx-auto w-full max-w-sm">
      <CardHeader className="flex justify-center">
        <Button variant="outline" onClick={() => onRenderComponent(1)}>
          Login
        </Button>
        <Button variant="outline" onClick={() => onRenderComponent(2)}>
          Signup
        </Button>
      </CardHeader>
      <CardContent className="-mb-(--card-spacing)">{onComponent}</CardContent>
    </Card>
  )
}

export default Authentication
