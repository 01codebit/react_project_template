"use client"

import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

export default function ToastDemo() {
  return (
    <Button variant="outline" className="w-full max-w-sm top-0 left-0 pointer-events-auto" onClick={showToast}>
      Show Toast
    </Button>
  )
}

function showToast() {
    const id = toast.add({
        title: "Event created",
        description: "Sunday, December 3 at 9:00 AM",
        actionProps: {
            children: "Undo",
            onClick() {
                toast.close(id)
            },
        },
    })
}
