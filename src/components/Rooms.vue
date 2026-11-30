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

createRooms();


</script>

<template>
    <section class="d-flex flex-wrap gap-5 justify-content-center mb-4">
        <div v-for="room in rooms.getRooms()" :key="room" class="room-card">
            <div class="room-card-header">
                <div class="room-icon">
                    <i class="bi bi-person"></i>
                </div>

                <span class="room-status">
                    <span class="status-dot"></span>
                    {{ room.getAvailable()?"Szabad":"Foglalt" }}
                </span>
            </div>

            <div class="room-card-body">
                <div class="room-type">
                    {{ room.getRoomType() }}
                </div>

                <h5 class="room-title">
                    {{ room.getRoomNumber() }}
                </h5>

                <div class="room-details">
                    <div class="room-capacity">
                        <i class="bi bi-people"></i>
                        <span>{{ room.getRoomCapacity() }}</span>
                    </div>

                    <div class="room-price">
                        {{ room.getRoomFeePerPerson() }} <span>/ éj</span>
                    </div>
                </div>
            </div>

            <button class="btn room-booking-btn">
                Szoba foglalása
            </button>
        </div>
    </section>
</template>

<style scoped>
.room-card {
    width: 100%;
    max-width: 280px;
    padding: 14px;
    background: #ffffff;
    border: 1px solid #e5ece9;
    border-top: 3px solid #329b79;
    border-radius: 17px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.02);

    display: flex;
    flex-direction: column;
    gap: 14px;

    font-family: Arial, sans-serif;
}

.room-card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.room-icon {
    width: 38px;
    height: 38px;
    border-radius: 12px;
    background: #e7f2ed;

    display: flex;
    align-items: center;
    justify-content: center;

    color: #205f4e;
    font-size: 17px;
}

.room-status {
    display: inline-flex;
    align-items: center;
    gap: 4px;

    padding: 5px 10px;
    border-radius: 20px;

    background: #e5f4ee;
    color: #287b60;

    font-size: 10px;
    font-weight: 600;
}

.status-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #329b79;
}

.room-card-body {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.room-type {
    color: #c47b2b;
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
}

.room-title {
    margin: 0;
    color: #17212b;
    font-size: 20px;
    font-weight: 400;
}

.room-details {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;

    margin-top: 10px;
}

.room-capacity {
    display: flex;
    align-items: center;
    gap: 5px;

    color: #6b858f;
    font-size: 11px;
}

.room-price {
    color: #526b73;
    font-size: 12px;
    font-weight: 700;
    white-space: nowrap;
}

.room-price span {
    font-weight: 400;
}

.room-booking-btn {
    width: 100%;
    padding: 7px 12px;

    background: #205f50;
    border: 1px solid #205f50;
    border-radius: 5px;

    color: #ffffff;
    font-size: 13px;
    font-weight: 500;

    transition: background 0.2s ease;
}

.room-booking-btn:hover {
    background: #174b3e;
    border-color: #174b3e;
    color: #ffffff;
}

.room-booking-btn:focus-visible {
    outline: 3px solid rgba(50, 155, 121, 0.3);
    outline-offset: 2px;
}
</style>