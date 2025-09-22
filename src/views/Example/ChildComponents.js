import React from "react";

class ChildCoponents extends React.Component {

    state = {
        showJobs: false,
    }

    handleShowHide = () => {
        this.setState({
            showJobs: !this.state.showJobs
        })
    }

    handleOnclickDelete = (job) => {
        console.log(">>>> handleOnclickDelete: ", job)
        this.props.deleteJob(job)
    }

    render() {

        let { arrJob } = this.props;
        let { showJobs } = this.state;
        let check = showJobs === true ? 'showJobs is true' : 'showJobs is false';
        console.log('>>>> Check conditional: ', check)
        return (
            <div className="content">

                {showJobs === false ?
                    <div>
                        <button onClick={() => this.handleShowHide()}> Show </button>
                    </div>
                    :
                    <>
                        <div className="job-list">
                            {
                                arrJob.map((item, index) => {
                                    return (
                                        <div key={item.id}>
                                            {item.title} - {item.salary} $
                                            <></> <span onClick={() => this.handleOnclickDelete(item)}>X</span>
                                        </div>
                                    )
                                })
                            }
                        </div>

                        <div>
                            <button onClick={() => this.handleShowHide()}> Hide </button>
                        </div>
                    </>
                }
            </div>

        )
    }
}

export default ChildCoponents;