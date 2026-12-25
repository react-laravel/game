'use client'

import { DoorOpen, Loader2, Plus, UserPlus, Users } from 'lucide-react'
import { GameStage } from '@/components/game'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import type { MonopolyRoomSummary } from '../types'

interface MonopolyLobbyProps {
  rooms: MonopolyRoomSummary[]
  roomName: string
  loading: boolean
  error: string | null
  onRoomNameChange: (roomName: string) => void
  onCreateRoom: () => void
  onOpenRoom: (room: MonopolyRoomSummary) => void
}

export function MonopolyLobby({
  rooms,
  roomName,
  loading,
  error,
  onRoomNameChange,
  onCreateRoom,
  onOpenRoom,
}: MonopolyLobbyProps) {
  return (
    <GameStage gameId="monopoly" title="地产棋局" contentClassName="overflow-y-auto">
      <div className="mx-auto w-full max-w-5xl space-y-6 py-4">
        {error && (
          <div role="alert" className="rounded-xl border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
            {error}
          </div>
        )}

        <Card>
          <CardHeader>
            <CardTitle>创建房间</CardTitle>
          </CardHeader>
          <CardContent>
            <form
              className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-end"
              onSubmit={event => {
                event.preventDefault()
                if (!loading) onCreateRoom()
              }}
            >
              <label className="flex min-w-0 flex-1 flex-col gap-1.5 text-sm text-muted-foreground">
                房间名称
                <Input
                  value={roomName}
                  onChange={event => onRoomNameChange(event.target.value)}
                  maxLength={40}
                />
              </label>
              <Button type="submit" disabled={loading} className="sm:w-36">
                {loading ? <Loader2 className="animate-spin" /> : <Plus />} 创建
              </Button>
            </form>
          </CardContent>
        </Card>

        <section aria-labelledby="room-list-title">
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <h2 id="room-list-title" className="text-lg font-bold">房间列表</h2>
            <span className="text-sm tabular-nums text-muted-foreground">{rooms.length} 个房间</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {rooms.map(room => (
              <Card key={room.id} className="justify-between">
                <CardContent className="space-y-4">
                  <div className="min-w-0">
                    <h3 className="truncate font-semibold" title={room.name}>{room.name}</h3>
                    <p className="mt-1 flex items-center gap-1.5 text-sm tabular-nums text-muted-foreground">
                      <Users className="size-4" aria-hidden="true" />
                      {room.players_count}/{room.max_players} 人
                    </p>
                  </div>
                  <Button
                    className="w-full"
                    variant={room.is_member ? 'default' : 'outline'}
                    onClick={() => onOpenRoom(room)}
                  >
                    <UserPlus /> {room.is_member ? '回到房间' : '加入'}
                  </Button>
                </CardContent>
              </Card>
            ))}
            {rooms.length === 0 && (
              <div className="col-span-full grid justify-items-center gap-3 rounded-2xl border border-dashed bg-muted/40 px-4 py-8 text-center text-sm text-muted-foreground">
                <DoorOpen className="size-6" aria-hidden="true" />
                暂无房间，创建一个新对局即可开始。
              </div>
            )}
          </div>
        </section>
      </div>
    </GameStage>
  )
}
