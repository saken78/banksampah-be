-- CreateTable
CREATE TABLE `bank_sampah` (
    `id` VARCHAR(191) NOT NULL DEFAULT (uuid()),
    `nama` VARCHAR(100) NOT NULL,
    `tipe` ENUM('bsu', 'bsi') NOT NULL DEFAULT 'bsu',
    `alamat` TEXT NULL,
    `kontak` VARCHAR(50) NULL,
    `status` ENUM('aktif', 'nonaktif') NOT NULL DEFAULT 'aktif',
    `id_tabungan` VARCHAR(191) NULL,
    `created_at` DATETIME(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    UNIQUE INDEX `bank_sampah_id_tabungan_key`(`id_tabungan`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `petugas` (
    `id` VARCHAR(191) NOT NULL DEFAULT (uuid()),
    `nama_lengkap` VARCHAR(255) NOT NULL,
    `username` VARCHAR(50) NOT NULL,
    `password` VARCHAR(255) NOT NULL,
    `role` ENUM('admin', 'petugas_bsu', 'petugas_bsi') NOT NULL,
    `status` ENUM('aktif', 'nonaktif') NOT NULL DEFAULT 'aktif',
    `id_bank_sampah` VARCHAR(191) NULL,
    `created_at` DATETIME(0) NULL DEFAULT CURRENT_TIMESTAMP(0),
    `rt_hash` VARCHAR(255) NULL,
    `expires_at` TIMESTAMP(0) NULL,

    UNIQUE INDEX `petugas_username_key`(`username`),
    INDEX `petugas_id_bank_sampah_idx`(`id_bank_sampah`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pengepul` (
    `id` VARCHAR(191) NOT NULL DEFAULT (uuid()),
    `nama` VARCHAR(100) NOT NULL,
    `kontak` VARCHAR(50) NULL,
    `alamat` TEXT NULL,
    `status` ENUM('aktif', 'nonaktif') NOT NULL DEFAULT 'aktif',
    `created_at` DATETIME(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `jenis_sampah` (
    `id` VARCHAR(191) NOT NULL DEFAULT (uuid()),
    `nama_sampah` VARCHAR(100) NOT NULL,
    `deskripsi` TEXT NULL,
    `satuan` VARCHAR(10) NOT NULL DEFAULT 'kg',
    `status` ENUM('aktif', 'nonaktif') NOT NULL DEFAULT 'aktif',
    `created_at` DATETIME(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `harga_sampah` (
    `id` VARCHAR(191) NOT NULL DEFAULT (uuid()),
    `id_jenis_sampah` VARCHAR(191) NOT NULL,
    `level` ENUM('nasabah', 'bsu', 'pengepul') NOT NULL,
    `harga` DECIMAL(12, 2) NOT NULL,
    `berlaku_mulai` DATETIME(0) NOT NULL,
    `created_at` DATETIME(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    INDEX `harga_sampah_id_jenis_sampah_level_berlaku_mulai_idx`(`id_jenis_sampah`, `level`, `berlaku_mulai`),
    UNIQUE INDEX `harga_sampah_id_jenis_sampah_level_berlaku_mulai_key`(`id_jenis_sampah`, `level`, `berlaku_mulai`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `warga` (
    `id` VARCHAR(191) NOT NULL DEFAULT (uuid()),
    `nama_lengkap` VARCHAR(100) NULL,
    `nik` VARCHAR(32) NULL,
    `alamat` TEXT NULL,
    `kontak` VARCHAR(50) NULL,
    `status` ENUM('aktif', 'nonaktif') NOT NULL DEFAULT 'aktif',
    `id_bank_sampah` VARCHAR(191) NOT NULL,
    `id_tabungan` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    UNIQUE INDEX `warga_nik_key`(`nik`),
    UNIQUE INDEX `warga_id_tabungan_key`(`id_tabungan`),
    INDEX `warga_id_bank_sampah_idx`(`id_bank_sampah`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `tabungan` (
    `id` VARCHAR(191) NOT NULL DEFAULT (uuid()),
    `nilai` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `created_at` DATETIME(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `transaksi` (
    `id` VARCHAR(191) NOT NULL DEFAULT (uuid()),
    `id_petugas` VARCHAR(191) NOT NULL,
    `id_tabungan` VARCHAR(191) NOT NULL,
    `jenis_transaksi` ENUM('setor_sampah', 'tarik_tunai', 'pembayaran_induk', 'penjualan_pengepul', 'penyesuaian') NOT NULL,
    `tanggal` DATETIME(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `nilai` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `keterangan` TEXT NULL,
    `id_penimbangan` VARCHAR(191) NULL,
    `id_penjualan_induk` VARCHAR(191) NULL,
    `id_penjualan_pengepul` VARCHAR(191) NULL,
    `created_at` DATETIME(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    UNIQUE INDEX `transaksi_id_penimbangan_key`(`id_penimbangan`),
    UNIQUE INDEX `transaksi_id_penjualan_induk_key`(`id_penjualan_induk`),
    UNIQUE INDEX `transaksi_id_penjualan_pengepul_key`(`id_penjualan_pengepul`),
    INDEX `transaksi_id_petugas_idx`(`id_petugas`),
    INDEX `transaksi_id_tabungan_idx`(`id_tabungan`),
    INDEX `transaksi_tanggal_idx`(`tanggal`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `penimbangan` (
    `id` VARCHAR(191) NOT NULL DEFAULT (uuid()),
    `id_warga` VARCHAR(191) NOT NULL,
    `id_petugas` VARCHAR(191) NOT NULL,
    `id_bank_sampah` VARCHAR(191) NOT NULL,
    `tanggal` DATETIME(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `total_harga` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `created_at` DATETIME(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    INDEX `penimbangan_id_warga_idx`(`id_warga`),
    INDEX `penimbangan_id_petugas_idx`(`id_petugas`),
    INDEX `penimbangan_id_bank_sampah_idx`(`id_bank_sampah`),
    INDEX `penimbangan_tanggal_idx`(`tanggal`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `detail_timbangan` (
    `id` VARCHAR(191) NOT NULL DEFAULT (uuid()),
    `id_penimbangan` VARCHAR(191) NOT NULL,
    `id_jenis_sampah` VARCHAR(191) NOT NULL,
    `berat_kg` DECIMAL(10, 2) NOT NULL DEFAULT 0,
    `harga` DECIMAL(12, 2) NOT NULL DEFAULT 0,
    `subtotal` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `created_at` DATETIME(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    INDEX `detail_timbangan_id_jenis_sampah_idx`(`id_jenis_sampah`),
    INDEX `detail_timbangan_id_penimbangan_idx`(`id_penimbangan`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `penjualan_ke_induk` (
    `id` VARCHAR(191) NOT NULL DEFAULT (uuid()),
    `id_bank_sampah` VARCHAR(191) NOT NULL,
    `id_petugas` VARCHAR(191) NOT NULL,
    `tanggal_serah` DATETIME(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `total_berat` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `total_uang` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `status_bayar` ENUM('belum', 'lunas') NOT NULL DEFAULT 'belum',
    `tanggal_bayar` DATETIME(0) NULL,
    `created_at` DATETIME(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    INDEX `penjualan_ke_induk_id_bank_sampah_idx`(`id_bank_sampah`),
    INDEX `penjualan_ke_induk_id_petugas_idx`(`id_petugas`),
    INDEX `penjualan_ke_induk_tanggal_serah_idx`(`tanggal_serah`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `detail_penjualan_induk` (
    `id` VARCHAR(191) NOT NULL DEFAULT (uuid()),
    `id_penjualan_induk` VARCHAR(191) NOT NULL,
    `id_detail_timbangan` VARCHAR(191) NOT NULL,
    `berat` DECIMAL(10, 2) NOT NULL DEFAULT 0,
    `harga_bsu` DECIMAL(12, 2) NOT NULL DEFAULT 0,
    `subtotal` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `created_at` DATETIME(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    INDEX `detail_penjualan_induk_id_penjualan_induk_idx`(`id_penjualan_induk`),
    INDEX `detail_penjualan_induk_id_detail_timbangan_idx`(`id_detail_timbangan`),
    UNIQUE INDEX `detail_penjualan_induk_id_penjualan_induk_id_detail_timbanga_key`(`id_penjualan_induk`, `id_detail_timbangan`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `penjualan_ke_pengepul` (
    `id` VARCHAR(191) NOT NULL DEFAULT (uuid()),
    `id_pengepul` VARCHAR(191) NOT NULL,
    `id_petugas` VARCHAR(191) NOT NULL,
    `tanggal_jual` DATETIME(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `total_berat` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `total_pendapatan` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `created_at` DATETIME(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    INDEX `penjualan_ke_pengepul_id_pengepul_idx`(`id_pengepul`),
    INDEX `penjualan_ke_pengepul_id_petugas_idx`(`id_petugas`),
    INDEX `penjualan_ke_pengepul_tanggal_jual_idx`(`tanggal_jual`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `detail_penjualan_pengepul` (
    `id` VARCHAR(191) NOT NULL DEFAULT (uuid()),
    `id_penjualan_pengepul` VARCHAR(191) NOT NULL,
    `id_detail_penjualan_induk` VARCHAR(191) NOT NULL,
    `berat` DECIMAL(10, 2) NOT NULL DEFAULT 0,
    `harga_pengepul` DECIMAL(12, 2) NOT NULL DEFAULT 0,
    `harga_bsu` DECIMAL(12, 2) NOT NULL DEFAULT 0,
    `subtotal` DECIMAL(14, 2) NOT NULL DEFAULT 0,
    `created_at` DATETIME(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    INDEX `detail_penjualan_pengepul_id_penjualan_pengepul_idx`(`id_penjualan_pengepul`),
    INDEX `detail_penjualan_pengepul_id_detail_penjualan_induk_idx`(`id_detail_penjualan_induk`),
    UNIQUE INDEX `detail_penjualan_pengepul_id_penjualan_pengepul_id_detail_pe_key`(`id_penjualan_pengepul`, `id_detail_penjualan_induk`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `bank_sampah` ADD CONSTRAINT `bank_sampah_id_tabungan_fkey` FOREIGN KEY (`id_tabungan`) REFERENCES `tabungan`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `petugas` ADD CONSTRAINT `petugas_id_bank_sampah_fkey` FOREIGN KEY (`id_bank_sampah`) REFERENCES `bank_sampah`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `harga_sampah` ADD CONSTRAINT `harga_sampah_id_jenis_sampah_fkey` FOREIGN KEY (`id_jenis_sampah`) REFERENCES `jenis_sampah`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `warga` ADD CONSTRAINT `warga_id_bank_sampah_fkey` FOREIGN KEY (`id_bank_sampah`) REFERENCES `bank_sampah`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `warga` ADD CONSTRAINT `warga_id_tabungan_fkey` FOREIGN KEY (`id_tabungan`) REFERENCES `tabungan`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `transaksi` ADD CONSTRAINT `transaksi_id_petugas_fkey` FOREIGN KEY (`id_petugas`) REFERENCES `petugas`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `transaksi` ADD CONSTRAINT `transaksi_id_tabungan_fkey` FOREIGN KEY (`id_tabungan`) REFERENCES `tabungan`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `transaksi` ADD CONSTRAINT `transaksi_id_penimbangan_fkey` FOREIGN KEY (`id_penimbangan`) REFERENCES `penimbangan`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `transaksi` ADD CONSTRAINT `transaksi_id_penjualan_induk_fkey` FOREIGN KEY (`id_penjualan_induk`) REFERENCES `penjualan_ke_induk`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `transaksi` ADD CONSTRAINT `transaksi_id_penjualan_pengepul_fkey` FOREIGN KEY (`id_penjualan_pengepul`) REFERENCES `penjualan_ke_pengepul`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `penimbangan` ADD CONSTRAINT `penimbangan_id_warga_fkey` FOREIGN KEY (`id_warga`) REFERENCES `warga`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `penimbangan` ADD CONSTRAINT `penimbangan_id_petugas_fkey` FOREIGN KEY (`id_petugas`) REFERENCES `petugas`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `penimbangan` ADD CONSTRAINT `penimbangan_id_bank_sampah_fkey` FOREIGN KEY (`id_bank_sampah`) REFERENCES `bank_sampah`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `detail_timbangan` ADD CONSTRAINT `detail_timbangan_id_jenis_sampah_fkey` FOREIGN KEY (`id_jenis_sampah`) REFERENCES `jenis_sampah`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `detail_timbangan` ADD CONSTRAINT `detail_timbangan_id_penimbangan_fkey` FOREIGN KEY (`id_penimbangan`) REFERENCES `penimbangan`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `penjualan_ke_induk` ADD CONSTRAINT `penjualan_ke_induk_id_bank_sampah_fkey` FOREIGN KEY (`id_bank_sampah`) REFERENCES `bank_sampah`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `penjualan_ke_induk` ADD CONSTRAINT `penjualan_ke_induk_id_petugas_fkey` FOREIGN KEY (`id_petugas`) REFERENCES `petugas`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `detail_penjualan_induk` ADD CONSTRAINT `detail_penjualan_induk_id_penjualan_induk_fkey` FOREIGN KEY (`id_penjualan_induk`) REFERENCES `penjualan_ke_induk`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `detail_penjualan_induk` ADD CONSTRAINT `detail_penjualan_induk_id_detail_timbangan_fkey` FOREIGN KEY (`id_detail_timbangan`) REFERENCES `detail_timbangan`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `penjualan_ke_pengepul` ADD CONSTRAINT `penjualan_ke_pengepul_id_pengepul_fkey` FOREIGN KEY (`id_pengepul`) REFERENCES `pengepul`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `penjualan_ke_pengepul` ADD CONSTRAINT `penjualan_ke_pengepul_id_petugas_fkey` FOREIGN KEY (`id_petugas`) REFERENCES `petugas`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `detail_penjualan_pengepul` ADD CONSTRAINT `detail_penjualan_pengepul_id_penjualan_pengepul_fkey` FOREIGN KEY (`id_penjualan_pengepul`) REFERENCES `penjualan_ke_pengepul`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `detail_penjualan_pengepul` ADD CONSTRAINT `detail_penjualan_pengepul_id_detail_penjualan_induk_fkey` FOREIGN KEY (`id_detail_penjualan_induk`) REFERENCES `detail_penjualan_induk`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
