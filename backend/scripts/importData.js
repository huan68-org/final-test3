// scripts/importData.js
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Teacher = require('../models/Teacher');
const TeacherPosition = require('../models/TeacherPosition');

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

// Dữ liệu mẫu cho Positions
const positions = [
  {
    code: 'GV',
    name: 'Giáo viên',
    des: 'Giảng dạy các môn học',
    isActive: true,
    isDeleted: false,
  },
  {
    code: 'GVCN',
    name: 'Giáo viên chủ nhiệm',
    des: 'Giáo viên chủ nhiệm lớp',
    isActive: true,
    isDeleted: false,
  },
  {
    code: 'TPCM',
    name: 'Tổ trưởng chuyên môn',
    des: 'Quản lý tổ chuyên môn',
    isActive: true,
    isDeleted: false,
  },
  {
    code: 'HIEUTRUONG',
    name: 'Hiệu trưởng',
    des: 'Quản lý toàn trường',
    isActive: true,
    isDeleted: false,
  },
  {
    code: 'PHOHIEUTRUONG',
    name: 'Phó hiệu trưởng',
    des: 'Hỗ trợ hiệu trưởng',
    isActive: true,
    isDeleted: false,
  },
];

// Dữ liệu mẫu cho Users và Teachers
const usersData = [
  {
    name: 'Nguyễn Văn An',
    email: 'nguyenvanan@gmail.com',
    phoneNumber: '0901234567',
    address: 'Hà Nội',
    identity: '001234567890',
    dob: new Date('1985-05-15'),
  },
  {
    name: 'Trần Thị Bình',
    email: 'tranthibinh@gmail.com',
    phoneNumber: '0902345678',
    address: 'Hồ Chí Minh',
    identity: '001234567891',
    dob: new Date('1987-08-20'),
  },
  {
    name: 'Lê Văn Cường',
    email: 'levancuong@gmail.com',
    phoneNumber: '0903456789',
    address: 'Đà Nẵng',
    identity: '001234567892',
    dob: new Date('1990-03-10'),
  },
  {
    name: 'Phạm Thị Dung',
    email: 'phamthidung@gmail.com',
    phoneNumber: '0904567890',
    address: 'Hải Phòng',
    identity: '001234567893',
    dob: new Date('1988-12-25'),
  },
  {
    name: 'Hoàng Văn Em',
    email: 'hoangvanem@gmail.com',
    phoneNumber: '0905678901',
    address: 'Cần Thơ',
    identity: '001234567894',
    dob: new Date('1992-07-30'),
  },
];

const teachersData = [
  {
    degrees: [
      {
        type: 'Bachelor',
        school: 'Đại học Sư phạm Hà Nội',
        major: 'Toán học',
        year: 2007,
        isGraduated: true,
      },
      {
        type: 'Master',
        school: 'Đại học Sư phạm Hà Nội',
        major: 'Toán ứng dụng',
        year: 2010,
        isGraduated: true,
      },
    ],
    startDate: new Date('2007-09-01'),
    isActive: true,
  },
  {
    degrees: [
      {
        type: 'Bachelor',
        school: 'Đại học Sư phạm TP.HCM',
        major: 'Ngữ văn',
        year: 2009,
        isGraduated: true,
      },
    ],
    startDate: new Date('2009-09-01'),
    isActive: true,
  },
  {
    degrees: [
      {
        type: 'Bachelor',
        school: 'Đại học Sư phạm Đà Nẵng',
        major: 'Tiếng Anh',
        year: 2012,
        isGraduated: true,
      },
      {
        type: 'Master',
        school: 'Đại học Ngoại ngữ Hà Nội',
        major: 'Ngôn ngữ học',
        year: 2015,
        isGraduated: true,
      },
    ],
    startDate: new Date('2012-09-01'),
    isActive: true,
  },
  {
    degrees: [
      {
        type: 'Bachelor',
        school: 'Đại học Sư phạm Hà Nội',
        major: 'Vật lý',
        year: 2010,
        isGraduated: true,
      },
    ],
    startDate: new Date('2010-09-01'),
    isActive: true,
  },
  {
    degrees: [
      {
        type: 'Bachelor',
        school: 'Đại học Sư phạm TP.HCM',
        major: 'Hóa học',
        year: 2014,
        isGraduated: true,
      },
    ],
    startDate: new Date('2014-09-01'),
    isActive: false,
  },
];

const importData = async () => {
  try {
    await connectDB();

    // Xóa dữ liệu cũ
    console.log('🗑️  Deleting old data...');
    await User.deleteMany();
    await Teacher.deleteMany();
    await TeacherPosition.deleteMany();

    // Import Positions
    console.log('📝 Importing positions...');
    const createdPositions = await TeacherPosition.insertMany(positions);
    console.log(`✅ ${createdPositions.length} positions imported`);

    // Import Users và Teachers
    console.log('📝 Importing users and teachers...');
    for (let i = 0; i < usersData.length; i++) {
      // Tạo User
      const user = await User.create({
        ...usersData[i],
        role: 'TEACHER',
        isDeleted: false,
      });

      // Tạo mã giáo viên
      const code = Math.floor(1000000000 + Math.random() * 9000000000).toString();

      // Chọn ngẫu nhiên 1-2 positions
      const numPositions = Math.floor(Math.random() * 2) + 1;
      const selectedPositions = [];
      for (let j = 0; j < numPositions; j++) {
        const randomIndex = Math.floor(Math.random() * createdPositions.length);
        if (!selectedPositions.includes(createdPositions[randomIndex]._id)) {
          selectedPositions.push(createdPositions[randomIndex]._id);
        }
      }

      // Tạo Teacher
      await Teacher.create({
        userId: user._id,
        code,
        ...teachersData[i],
        teacherPositionsId: selectedPositions,
        isDeleted: false,
      });

      console.log(`✅ Created teacher: ${user.name}`);
    }

    console.log('✅ Data imported successfully!');
    process.exit();
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

const deleteData = async () => {
  try {
    await connectDB();

    console.log('🗑️  Deleting all data...');
    await User.deleteMany();
    await Teacher.deleteMany();
    await TeacherPosition.deleteMany();

    console.log('✅ Data deleted successfully!');
    process.exit();
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

// Chạy script
if (process.argv[2] === '-i') {
  importData();
} else if (process.argv[2] === '-d') {
  deleteData();
} else {
  console.log('Usage:');
  console.log('  node scripts/importData.js -i  (import data)');
  console.log('  node scripts/importData.js -d  (delete data)');
  process.exit();
}
