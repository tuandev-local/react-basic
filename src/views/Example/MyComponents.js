import React from "react";
import ChildComponents from "./ChildComponents";
import AddComponents from "./AddComponents";

class MyComponents extends React.Component {

    state = {

        arrJob: [
            { id: 'job1', title: 'Developers', salary: '500' },
            { id: 'job2', title: 'Testers', salary: '400' },
            { id: 'job3', title: 'Project Managers', salary: '1000' },
        ]
    }

    addNewJob = (job) => {
        console.log('Check job: ', job)
        let currentJob = this.state.arrJob
        currentJob.push(job)
        this.setState({
            arrJob: currentJob,
            // arrJob: [...this.state.arrJob, job]

        })
    }

    deleteJob = (job) => {
        let currentJob = this.state.arrJob
        currentJob = currentJob.filter(item => item.id !== job.id)
        this.setState({
            arrJob: currentJob,
        })
    }


    render() {

        return (
            <div className="content">
                <AddComponents
                    addNewJob={this.addNewJob}
                />


                <ChildComponents

                    arrJob={this.state.arrJob}
                    deleteJob={this.deleteJob}
                />




            </div>

        )
    }
}

export default MyComponents;