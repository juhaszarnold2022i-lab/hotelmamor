
<script setup>
import { ref } from 'vue'


const arrival = ref('')
const departure = ref('')
const roomType = ref('')
const onlyAvailable = ref(false)
</script>

<template>
    <section class="search-panel">
        <form class="search-form">
            <div class="search-field">
                <label for="arrival" class="form-label">
                    Érkezés
                </label>

                <input
                    id="arrival"
                    v-model="arrival"
                    type="date"
                    class="form-control"
                >
            </div>

            <div class="search-field">
                <label for="departure" class="form-label">
                    Távozás
                </label>

                <input
                    id="departure"
                    v-model="departure"
                    type="date"
                    class="form-control"
                >
            </div>

            <div class="search-field">
                <label for="roomType" class="form-label">
                    Szobatípus
                </label>

                <select
                    id="roomType"
                    v-model="roomType"
                    class="form-select"
                >
                    <option value="">Mindegyik</option>

                    <option
                        v-for="room in props.source"
                        :key="room.roomNumber"
                        :value="room.roomType"
                    >
                        {{ room.roomType }}
                    </option>
                </select>
            </div>

            <div class="availability-field">
                <div class="form-check form-switch">
                    <input
                        id="onlyAvailable"
                        v-model="onlyAvailable"
                        class="form-check-input"
                        type="checkbox"
                        role="switch"
                    >

                    <label
                        for="onlyAvailable"
                        class="form-check-label"
                    >
                        Csak szabad szobák
                    </label>
                </div>
            </div>
        </form>
    </section>
</template>

<style scoped>
.search-panel {
  
    margin: 20px;
    width: 90vw;
    justify-self: center;
    padding: 20px;
    background-color: #fff;
    border: 1px solid #e9ecef;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.466);
}

.search-form {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr auto;
    align-items: end;
    gap: 12px;
}

.search-field {
    min-width: 0;
}

.search-field .form-label {
    display: block;
    margin-bottom: 5px;
    font-weight: 500;
    color: #495057;
}

.search-field .form-control,
.search-field .form-select  {
    height: 32px;
    min-height: 32px;
    padding: 4px 8px;
    color: #495057;
    border: 1px solid #dee2e6;
    border-radius: 5px;
    background-color: #fff;
    box-shadow: none;
}

.search-field .form-control:focus,
.search-field .form-select:focus {
    border-color: #adb5bd;
    box-shadow: 0 0 0 2px rgba(108, 117, 125, 0.1);
}

.availability-field {
    display: flex;
    align-items: center;
    height: 32px;
    white-space: nowrap;
}

.availability-field .form-check {
    display: flex;
    align-items: center;
    gap: 6px;
    margin: 0;
    padding-left: 0;
}

.availability-field .form-check-input {
    float: none;
    margin: 0;
    width: 28px;
    height: 14px;
    cursor: pointer;
}

.availability-field .form-check-label {
    color: #495057;
    cursor: pointer;
}

@media (max-width: 768px) {
    .search-form {
        grid-template-columns: 1fr 1fr;
    }

    .availability-field {
        grid-column: 1 / -1;
    }
}

@media (max-width: 480px) {
    .search-panel {
        padding: 12px;
    }

    .search-form {
        grid-template-columns: 1fr;
        gap: 10px;
    }

    .availability-field {
        grid-column: auto;
    }
}
</style>
