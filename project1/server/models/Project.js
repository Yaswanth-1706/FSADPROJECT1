import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  studentName: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['Web Development', 'Mobile App', 'Design', 'Data Science', 'AI/ML', 'Other'],
    default: 'Web Development'
  },
  startDate: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['In Progress', 'Completed', 'Pending Review', 'Graded'],
    default: 'In Progress'
  },
  progress: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  technologies: {
    type: String,
    default: ''
  },
  githubLink: {
    type: String,
    default: ''
  },
  liveLink: {
    type: String,
    default: ''
  },
  files: [{
    name: String,
    size: Number,
    type: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  grade: {
    type: String,
    enum: ['A+', 'A', 'B+', 'B', 'C+', 'C', 'D', 'F', null],
    default: null
  },
  feedback: {
    type: String,
    default: ''
  },
  createdDate: {
    type: Date,
    default: Date.now
  },
  updatedDate: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedDate before saving
projectSchema.pre('save', function(next) {
  this.updatedDate = Date.now();
  next();
});

const Project = mongoose.model('Project', projectSchema);

export default Project;
