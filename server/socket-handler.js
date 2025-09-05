import { sioVerifyToken } from './middlewares/sio-auth-middleware.js';
import User from './models/user-model.js';
import handlePeerSocket from './sockets/peer-socket.js'
import handleRoomSocket from './sockets/room-socket.js';

// id, participants, owner, createdAt

export const rooms = {}

export async function getPopulatedRoom(room) {
    const participants = await Promise.all(
        [...room.participants].map(async participantId => {
            const user = await User.findById(participantId, { password: 0, __v: 0 });
            if (!user) return null;
            return {
                ...user.toObject(),
                isOwner: participantId === room.ownerId
            };
        })
    );

    const pendingParticipants = await Promise.all(
        [...room.pendingParticipants].map(async participantId => {
            const user = await User.findById(participantId, { password: 0, __v: 0 });
            if (!user) return null;
            return {
                ...user.toObject(),
                isOwner: false
            };
        })
    );

    return {...room, participants, pendingParticipants};
}


function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

export default function socketHandler(io) {
    io.use(sioVerifyToken).on('connection', (socket) => {
        console.log(`User connected: ${socket.id}`)

        socket.on('disconnect', async () => {
            console.log(`User disconnected: ${socket.id}`)
        })

        handleRoomSocket(socket)
        handlePeerSocket(socket)
    })
}