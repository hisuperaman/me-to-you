import crypto from 'crypto'
import { getPopulatedRoom, rooms } from '../socket-handler.js';

// id, participants, owner, createdAt

function generateRoomId() {
    const part = () => crypto.randomBytes(2).toString('hex');
    return `${part()}-${part()}-${part()}`;
}

function joinRoom(roomId, socket) {
    const room = rooms[roomId];
    if (!room) throw new Error("Room does not exist");
    socket.join(roomId)

    // Already a participant
    if (room.participants.has(socket.id) || room.pendingParticipants.has(socket.id)) return;

    if (socket.id === room.ownerId) {
        room.participants.add(socket.id); // owner always directly added
    } else {
        room.pendingParticipants.add(socket.id); // waiting approval
    }
}

function leaveRoom(roomId, socket) {
    const room = rooms[roomId];
    if (!room) throw new Error("Room does not exist");
    socket.leave(roomId)

    room.participants.delete(socket.id);
    room.pendingParticipants.delete(socket.id);

    // If owner leaves, assign a new owner (optional)
    if (room.ownerId === socket.id) {
        const nextOwner = room.participants.values().next().value;
        room.ownerId = nextOwner || null;
    }

    // Delete room if empty
    if (room.participants.size === 0) {
        delete rooms[roomId];
    }
}

function approveParticipant(roomId, userId) {
    const room = rooms[roomId];
    if (!room) throw new Error("Room not found");

    if (room.pendingParticipants.has(userId)) {
        room.pendingParticipants.delete(userId);
        room.participants.add(userId);
    }
}

function rejectParticipant(roomId, userId) {
    const room = rooms[roomId];
    if (!room) throw new Error("Room not found");

    room.pendingParticipants.delete(userId);
}

function roomExists(roomId) {
    return !!rooms[roomId];
}

export default function handleRoomSocket(socket) {
    socket.on('new-call', async (data, ack) => {
        const ownerId = socket.id

        const roomId = generateRoomId()

        rooms[roomId] = {
            id: roomId,
            ownerId,
            participants: new Set([ownerId]),
            pendingParticipants: new Set(),
            createdAt: new Date()
        }

        try {
            joinRoom(roomId, socket)
            const room = await getPopulatedRoom(rooms[roomId])

            return ack({ message: 'Room created', room })
        }
        catch (e) {
            return ack({ message: e.message, error: true })
        }

    })

    socket.on('end-call', async (data, ack) => {
        const roomId = data.roomId

        try {
            leaveRoom(roomId, socket)

            if (roomExists(roomId)) {
                const room = await getPopulatedRoom(rooms[roomId])
                socket.to(roomId).emit('room-update', room)
            }

            return ack({ message: 'Call ended' })
        }
        catch (e) {
            return ack({ message: e.message, error: true })
        }
    })

    socket.on('join-room', async (data, ack) => {
        const roomId = data.roomId

        try {
            joinRoom(roomId, socket)
            const room = await getPopulatedRoom(rooms[roomId])

            socket.to(roomId).emit('room-update', room)
            return ack({ message: 'Requested to join' })
        }
        catch (e) {
            return ack({ message: e.message, error: true })
        }
    })

    socket.on('approve-request', async (data, ack) => {
        const roomId = data.roomId
        const userId = data.userId

        try {
            approveParticipant(roomId, userId)

            const room = await getPopulatedRoom(rooms[roomId])

            socket.to(roomId).emit('room-update', room)
            return ack({ message: 'Approved', room })
        }
        catch(e) {
            return ack({ message: e.message, error: true })
        }
    })

    socket.on('reject-request', async (data, ack) => {
        const roomId = data.roomId
        const userId = data.userId

        try {
            rejectParticipant(roomId, userId)

            const room = await getPopulatedRoom(rooms[roomId])

            socket.to(roomId).emit('room-update', room)
            socket.to(userId).emit('rejected', {})
            return ack({ message: 'Rejected', room })
        }
        catch(e) {
            return ack({ message: e.message, error: true })
        }
    })
}