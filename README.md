# API Testing dengan Cypress

Proyek ini adalah framework testing API menggunakan Cypress untuk menguji endpoint API dari project lain.

## Prerequisites

- Node.js (versi 14 atau lebih tinggi)
- Cypress terinstall
- Project API yang akan di-test sudah berjalan


### 1. Categories API (`categories.cy.js`)
- Test GET /categories
- Test POST /categories
- Test PUT /categories/:id
- Test DELETE /categories/:id

### 2. Product API (`product.cy.js`)
- Test GET /products
- Test POST /products
- Test PUT /products/:id
- Test DELETE /products/:id

## Custom Commands

File `cypress/support/commands.js` berisi custom commands yang dapat digunakan di seluruh test cases.

## Fixtures

File `cypress/fixtures/example.json` berisi data sample yang dapat digunakan untuk testing.

## Best Practices

1. **Isolation**: Setiap test case harus independent
2. **Cleanup**: Hapus data test setelah test selesai
3. **Assertions**: Gunakan assertions yang meaningful
4. **Error Handling**: Handle berbagai skenario error

## Troubleshooting

### Common Issues

1. **API tidak tersedia**: Pastikan API server sudah running
2. **CORS error**: Konfigurasi CORS di server API
3. **Timeout**: Adjust timeout di cypress.config.js

### Debugging

Gunakan `cy.log()` untuk debugging atau aktifkan Cypress Dashboard untuk melihat detail execution.

## Scripts NPM

- `npm test` - Menjalankan semua test cases dalam mode headless
- `npx cypress open` - Membuka Cypress Test Runner (GUI)
- `npx cypress run` - Menjalankan test dalam mode headless

## Kontribusi

1. Fork project
2. Buat feature branch
3. Commit changes
4. Push ke branch
5. Buat Pull Request

## License

MIT License