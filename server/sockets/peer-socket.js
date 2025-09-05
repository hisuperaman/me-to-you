export default function handlePeerSocket(socket) {
    socket.on('ice-candidate', (data) => {
        const {roomId, candidates} = data

        socket.to(roomId).emit('ice-candidate', candidates)
    })
    socket.on('offer', (data) => {
        const {roomId, offer} = data

        socket.to(roomId).emit('offer', {offer})
    })
    socket.on('answer', (data) => {
        const {roomId, answer} = data

        socket.to(roomId).emit('answer', {answer})
    })
}