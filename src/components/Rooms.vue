<script setup>
import { ref } from 'vue';
import roomsData from '../data/roomsData.js'

import { useRooms } from '../state/rooms';
import { useReservations } from '../state/reservations';

import Room from '../classes/Room.js'
import Reservatiom from '../classes/Reservatiom.js'


const rooms = useRooms();

const createRooms = () => {
    for (let i = 0; i < roomsData.length; i++) {
        rooms.addRooms(new Room(roomsData[i].roomNumber, roomsData[i].roomType, roomsData[i].roomCapacity, roomsData[i].roomFeePerPerson))
    }
}

createRooms()


</script>

<template>

</template>

<style scoped></style>