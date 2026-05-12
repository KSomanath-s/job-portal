const jobErrorValidation = (data) => {
    if (!data.title || !data.company || !data.location || !data.salary || !data.jobType || !data.skills || !data.description || !data.postedBy) {
        return 'title,company,location,salary,jobType,slills,description,postedBy are required'
    }
    return null;

}


module.exports = jobErrorValidation;