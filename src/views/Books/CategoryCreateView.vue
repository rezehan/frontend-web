<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center p-6">
    <div class="bg-white w-full max-w-xl p-8 rounded-2xl shadow-lg border border-gray-200">
      <h2 class="text-2xl font-bold text-gray-800 mb-6 text-center">Tambah Buku Baru</h2>

      <form @submit.prevent="sendBook" class="space-y-5">
        
        <div>
          <label class="block text-gray-700 font-medium mb-1">Nama Buku</label>
          <input 
            type="text" 
            v-model="form.name"
            class="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            placeholder="Masukkan nama buku"
          />
        </div>

        <div>
          <label class="block text-gray-700 font-medium mb-1">Tahun</label>
          <input 
            type="number" 
            v-model.number="form.year"
            class="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            placeholder="Contoh: 2020"
          />
        </div>

        <div>
          <label class="block text-gray-700 font-medium mb-1">Author</label>
          <input 
            type="text" 
            v-model="form.author"
            class="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            placeholder="Nama penulis"
          />
        </div>

        <div>
          <label class="block text-gray-700 font-medium mb-1">Summary</label>
          <textarea 
            v-model="form.summary"
            class="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            placeholder="Ringkasan buku"
            rows="3"
          ></textarea>
        </div>

        <div>
          <label class="block text-gray-700 font-medium mb-1">Publisher</label>
          <input 
            type="text" 
            v-model="form.publisher"
            class="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            placeholder="Nama penerbit"
          />
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-gray-700 font-medium mb-1">Page Count</label>
            <input 
              type="number" 
              v-model.number="form.pageCount"
              class="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              placeholder="Jumlah halaman"
            />
          </div>

          <div>
            <label class="block text-gray-700 font-medium mb-1">Read Page</label>
            <input 
              type="number" 
              v-model.number="form.readPage"
              class="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              placeholder="Halaman yang dibaca"
            />
          </div>
        </div>

        <div>
          <label class="block text-gray-700 font-medium mb-1">Finished</label>
          <select 
            v-model="form.finished"
            class="w-full p-3 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          >
            <option :value="true">Sudah selesai</option>
            <option :value="false">Belum selesai</option>
          </select>
        </div>

        <button 
          type="submit"
          class="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-all"
        >
          Simpan Buku
        </button>

      </form>
    </div>
  </div>
</template>


<script lang="ts">
import axios from "axios";
import { defineComponent, ref } from "vue";

export default defineComponent({
    setup() {
        interface BookForm {
            name: string;
            year: number | null;
            author: string;
            summary: string;
            publisher: string;
            pageCount: number | null;
            readPage: number | null;
            finished: boolean | null;
        }

        const form = ref<BookForm>({
            name: "",
            year: null,
            author: "",
            summary: "",
            publisher: "",
            pageCount: null,
            readPage: null,
            finished: null
        });

        const sendBook = async() => {
            try {
                const res = await axios.post("http://localhost:3000/books", form.value);
                console.log("Success:", res.data);
            } catch (err) {
                console.error("Error:", err);
            };
        };

        return {
            form,
            sendBook
        }
    }
})

</script>
