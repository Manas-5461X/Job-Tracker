import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { toast } from 'react-toastify';
import { useApplications } from '../hooks/useApplications';
import { generateSmartId } from '../utils/helpers';
import './AddApplication.css';

const schema = yup.object({
  company: yup.string().required('Company Name is required'),
  role: yup.string().required('Job Role is required'),
  location: yup.string().required('Location is required'),
  salary: yup.number().transform((value) => (Number.isNaN(value) ? null : value)).nullable(),
  currency: yup.string().oneOf(['INR', 'USD']).default('INR'),
  platform: yup.string().required('Platform is required'),
  status: yup.string().required('Status is required'),
  appliedDate: yup.date().required('Applied Date is required').typeError('Invalid date'),
  interviewDate: yup.date().nullable().transform((curr, orig) => orig === '' ? null : curr).typeError('Invalid date'),
  notes: yup.string(),
  jobDescription: yup.string(),
  resumeUrl: yup.string().url("Must be a valid URL (e.g., https://drv.ms/123)").nullable()
}).required();

const AddApplication = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { applications, addApplication, updateApplication } = useApplications();
  const isEditMode = !!id;

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      status: 'Applied',
      platform: 'LinkedIn',
      currency: 'INR',
      appliedDate: new Date().toISOString().split('T')[0]
    }
  });

  useEffect(() => {
    if (isEditMode) {
      const appToEdit = applications.find(app => app.id === id);
      if (appToEdit) {
        // Form needs YYYY-MM-DD for date inputs
        reset({
          ...appToEdit,
          appliedDate: appToEdit.appliedDate ? new Date(appToEdit.appliedDate).toISOString().split('T')[0] : '',
          interviewDate: appToEdit.interviewDate ? new Date(appToEdit.interviewDate).toISOString().split('T')[0] : ''
        });
      } else {
        toast.error("Application not found");
        navigate('/applications');
      }
    }
  }, [id, isEditMode, applications, reset, navigate]);

  const onSubmit = (data) => {
    const formattedData = {
      ...data,
      appliedDate: new Date(data.appliedDate).toISOString().split('T')[0],
      interviewDate: data.interviewDate ? new Date(data.interviewDate).toISOString().split('T')[0] : '',
    };

    if (isEditMode) {
      updateApplication(id, formattedData);
      toast.success('Application updated successfully');
    } else {
      const newId = generateSmartId(formattedData.company, formattedData.role, applications.length + 1);
      addApplication({ ...formattedData, id: newId, bookmarked: false });
      toast.success('Application added successfully');
    }
    navigate('/applications');
  };

  return (
    <div className="page-container form-page">
      <header className="page-header">
        <h1>{isEditMode ? 'Edit Application' : 'Add New Application'}</h1>
        <p>{isEditMode ? 'Update the details for this job application.' : 'Track a new opportunity in your pipeline.'}</p>
      </header>
      
      <div className="card form-card">
        <form onSubmit={handleSubmit(onSubmit)} className="application-form">
          <div className="form-row">
            <div className="form-group">
              <label>Company Name *</label>
              <input type="text" placeholder="e.g. Google, Stripe" className={errors.company ? 'error-input' : ''} {...register('company')} />
              {errors.company && <span className="error-msg">{errors.company.message}</span>}
            </div>
            
            <div className="form-group">
              <label>Job Role *</label>
              <input type="text" placeholder="e.g. Frontend Engineer" className={errors.role ? 'error-input' : ''} {...register('role')} />
              {errors.role && <span className="error-msg">{errors.role.message}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="currency">Currency</label>
              <select id="currency" {...register('currency')} className={errors.currency ? 'error-input' : ''}>
                <option value="INR">₹ INR</option>
                <option value="USD">$ USD</option>
              </select>
              {errors.currency && <p className="error-msg">{errors.currency.message}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="salary">Salary / Package</label>
              <input
                type="number"
                id="salary"
                {...register('salary')}
                placeholder="e.g. 1500000"
                className={errors.salary ? 'error-input' : ''}
              />
              {errors.salary && <p className="error-msg">{errors.salary.message}</p>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Location</label>
              <input type="text" placeholder="e.g. Remote, New York" className={errors.location ? 'error-input' : ''} {...register('location')} />
              {errors.location && <span className="error-msg">{errors.location.message}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Application Platform</label>
              <select {...register('platform')}>
                <option value="LinkedIn">LinkedIn</option>
                <option value="Company Website">Company Website</option>
                <option value="AngelList">AngelList</option>
                <option value="Indeed">Indeed</option>
                <option value="Referral">Referral</option>
                <option value="Other">Other</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Status *</label>
              <select {...register('status')}>
                <option value="Applied">Applied</option>
                <option value="Interviewing">Interviewing</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Applied Date *</label>
              <input type="date" className={errors.appliedDate ? 'error-input' : ''} {...register('appliedDate')} />
              {errors.appliedDate && <span className="error-msg">{errors.appliedDate.message}</span>}
            </div>
            
            <div className="form-group">
              <label>Interview Date</label>
              <input type="date" className={errors.interviewDate ? 'error-input' : ''} {...register('interviewDate')} />
              {errors.interviewDate && <span className="error-msg">{errors.interviewDate.message}</span>}
            </div>
          </div>

          <div className="form-group">
            <label>Resume Link (Optional)</label>
            <input type="url" placeholder="e.g. https://drive.google.com/... or portfolio link" className={errors.resumeUrl ? 'error-input' : ''} {...register('resumeUrl')} />
            {errors.resumeUrl && <span className="error-msg">{errors.resumeUrl.message}</span>}
          </div>

          <div className="form-group">
            <label>Job Description (Markdown Supported)</label>
            <textarea rows="10" placeholder="Paste the full job description here (Markdown headers, bullets, and bold text will be rendered)..." {...register('jobDescription')}></textarea>
          </div>

          <div className="form-group">
            <label>Notes</label>
            <textarea rows="3" placeholder="Important details, follow-up notes..." {...register('notes')}></textarea>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/applications')}>Cancel</button>
            <button type="submit" className="btn btn-primary">{isEditMode ? 'Save Changes' : 'Add Application'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddApplication;
